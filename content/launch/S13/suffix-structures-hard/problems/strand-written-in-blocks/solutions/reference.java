import java.io.*;
import java.util.*;

public class Main {
    static void byCode(int[] code, int[] second, int[] order, int[] cnt) {
        Arrays.fill(cnt, 0);
        for (int x : code) cnt[x + 1]++;
        for (int i = 1; i < cnt.length; i++) cnt[i] += cnt[i - 1];
        for (int i : second) order[cnt[code[i]]++] = i;
    }

    // Sort the suffixes of a list of numbers 0 .. classes - 1 by doubling.
    static int[] suffixOrder(int[] first, int classes) {
        int n = first.length;
        int[] code = first.clone(), order = new int[n], second = new int[n];
        int[] cnt = new int[Math.max(n, classes) + 1];
        for (int i = 0; i < n; i++) second[i] = i;
        byCode(code, second, order, cnt);
        for (int step = 1;; step *= 2) {
            int p = 0;
            for (int i = Math.max(0, n - step); i < n; i++) second[p++] = i;
            for (int i : order) if (i >= step) second[p++] = i - step;
            byCode(code, second, order, cnt);
            int r = 0;
            int[] fresh = new int[n];
            for (int i = 1; i < n; i++) {
                int x = order[i], y = order[i - 1];
                int a = x + step < n ? code[x + step] : -1, b = y + step < n ? code[y + step] : -1;
                if (code[x] != code[y] || a != b) r++;
                fresh[x] = r;
            }
            code = fresh;
            if (r == n - 1) return order;
        }
    }

    // Return the number of different patterns with at least two colours.
    static long twoColour(String t, int[] c) {
        int m = c.length;
        long[] key = new long[m];
        for (int i = 0; i < m; i++) key[i] = (t.charAt(i) - 'a') * 2000000000L + c[i];
        long[] names = key.clone();
        Arrays.sort(names);
        int kinds = 1;
        for (int i = 1; i < m; i++) if (names[i] != names[i - 1]) names[kinds++] = names[i];
        int[] code = new int[m], before = new int[m + 1], rank = new int[m], same = new int[m];
        for (int i = 0; i < m; i++) {
            code[i] = Arrays.binarySearch(names, 0, kinds, key[i]);
            before[i + 1] = before[i] + c[i];
        }
        int beads = before[m];
        int[] order = suffixOrder(code, kinds);
        for (int i = 0; i < m; i++) rank[order[i]] = i;
        for (int x = 0, k = 0; x < m; x++) {
            if (rank[x] == 0) {
                k = 0;
                continue;
            }
            int y = order[rank[x] - 1];
            while (x + k < m && y + k < m && code[x + k] == code[y + k]) k++;
            same[x] = before[x + k] - before[x];
            if (x + k < m && y + k < m && t.charAt(x + k) == t.charAt(y + k)) same[x] += Math.min(c[x + k], c[y + k]);
            if (k > 0) k--;
        }
        int[] last = new int[26], low = new int[26], done = new int[26];
        int[] left = new int[m], right = new int[m], common = new int[m];
        long[] now = new long[26];
        Arrays.fill(last, -1);
        Arrays.fill(right, -1);
        for (int x : order) {
            for (int ch = 0; ch < 26; ch++) low[ch] = Math.min(low[ch], same[x]);
            if (x == 0) continue;
            int ch = t.charAt(x - 1) - 'a';
            left[x] = last[ch];
            common[x] = low[ch];
            if (last[ch] >= 0) right[last[ch]] = x;
            now[ch] += beads - before[x] - common[x];
            last[ch] = x;
            low[ch] = beads;
        }
        long[] bySize = new long[m - 1];
        for (int i = 0; i < m - 1; i++) bySize[i] = (long) c[i] * m + i;
        Arrays.sort(bySize);
        long answer = 0;
        for (long item : bySize) {
            int i = (int) (item % m), ch = t.charAt(i) - 'a', x = i + 1;
            answer += now[ch] * (c[i] - done[ch]);  // viz: size
            done[ch] = c[i];
            int a = left[x], b = right[x];
            now[ch] += common[x] - (beads - before[x]);
            if (a >= 0) right[a] = b;
            if (b >= 0) {
                int joined = Math.min(common[x], common[b]);
                now[ch] += common[b] - joined;
                left[b] = a;
                common[b] = joined;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        String t = in.next();
        int[] c = new int[m];
        for (int i = 0; i < m; i++) c[i] = in.nextInt();
        System.out.println(twoColour(t, c));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
