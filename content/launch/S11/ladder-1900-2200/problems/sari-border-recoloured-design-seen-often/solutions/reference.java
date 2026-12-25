import java.io.*;
import java.util.*;

public class Main {
    static final long M1 = 67108859, M2 = 67108837, B = 131101;
    static int[] prev, after;
    static long[] p1, p2;

    static int firstPlace(int size, int k) {
        int n = prev.length;
        long h1 = 0, h2 = 0;
        for (int i = 0; i < size; i++) {
            int v = prev[i] >= 0 ? i - prev[i] : 0;
            h1 = (h1 * B + v) % M1;
            h2 = (h2 * B + v) % M2;
        }
        long[] keys = new long[n - size + 1];
        for (int left = 0; left + size <= n; left++) {
            keys[left] = h1 * M2 + h2;  // viz: window
            int right = left + size;
            if (right == n) break;
            int j = after[left];
            if (j < right) {
                h1 = (h1 - (j - left) * p1[right - 1 - j] % M1 + M1) % M1;
                h2 = (h2 - (j - left) * p2[right - 1 - j] % M2 + M2) % M2;
            }
            int add = prev[right] > left ? right - prev[right] : 0;
            h1 = (h1 * B + add) % M1;
            h2 = (h2 * B + add) % M2;
        }
        long[] sorted = keys.clone();
        Arrays.sort(sorted);
        Set<Long> good = new HashSet<>();
        for (int i = 0, j = 0; i < sorted.length; i = j) {
            while (j < sorted.length && sorted[j] == sorted[i]) j++;
            if (j - i >= k) good.add(sorted[i]);
        }
        for (int left = 0; left < keys.length; left++) {
            if (good.contains(keys[left])) return left;
        }
        return -1;
    }

    // Return {L, start} with start counted from 1.
    static int[] longestDesign(int k, int[] c) {
        int n = c.length;
        prev = new int[n];
        after = new int[n];
        p1 = new long[n + 1];
        p2 = new long[n + 1];
        Arrays.fill(prev, -1);
        Arrays.fill(after, n);
        Map<Integer, Integer> last = new HashMap<>();
        for (int i = 0; i < n; i++) {
            Integer at = last.put(c[i], i);
            if (at != null) {
                prev[i] = at;
                after[at] = i;
            }
        }
        p1[0] = p2[0] = 1;
        for (int i = 1; i <= n; i++) {
            p1[i] = p1[i - 1] * B % M1;
            p2[i] = p2[i - 1] * B % M2;
        }
        int low = 1, high = n - k + 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (firstPlace(mid, k) >= 0) low = mid;
            else high = mid - 1;
        }
        return new int[] {low, firstPlace(low, k) + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] answer = longestDesign(k, c);
        System.out.println(answer[0] + " " + answer[1]);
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
