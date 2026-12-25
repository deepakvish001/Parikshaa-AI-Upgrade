import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(TreeSet<Integer> ends, int length, int k) {
        int at = ends.first();
        for (int have = 1; have < k; have++) {
            Integer next = ends.ceiling(at + length);
            if (next == null) return false;
            at = next;
        }
        return true;
    }

    static long countCalls(String s, int k) {
        int n = s.length(), room = 2 * n + 2;
        int[][] go = new int[room][26];
        int[] link = new int[room], len = new int[room];
        ArrayList<TreeSet<Integer>> sets = new ArrayList<>();
        sets.add(new TreeSet<>());
        link[0] = -1;
        int count = 1, last = 0;
        for (int i = 0; i < n; i++) {
            int ch = s.charAt(i) - 'a';
            int cur = count++;
            len[cur] = len[last] + 1;
            TreeSet<Integer> own = new TreeSet<>();
            own.add(i + 1);
            sets.add(own);
            int p = last;
            while (p >= 0 && go[p][ch] == 0) {
                go[p][ch] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int q = go[p][ch];
                if (len[q] == len[p] + 1) link[cur] = q;
                else {
                    int clone = count++;
                    go[clone] = go[q].clone();
                    link[clone] = link[q];
                    len[clone] = len[p] + 1;
                    sets.add(new TreeSet<>());
                    while (p >= 0 && go[p][ch] == q) {
                        go[p][ch] = clone;
                        p = link[p];
                    }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
        }
        int[] head = new int[n + 1], chain = new int[count];
        Arrays.fill(head, 0);
        for (int v = count - 1; v > 0; v--) {
            chain[v] = head[len[v]];
            head[len[v]] = v;
        }
        long total = 0;
        for (int length = n; length > 0; length--)
            for (int v = head[length]; v != 0; v = chain[v]) {
                TreeSet<Integer> ends = sets.get(v);  // viz: group
                int shortest = len[link[v]] + 1, longest = Math.min(len[v], n / k);
                if (ends.size() >= k && shortest <= longest && fits(ends, shortest, k)) {
                    int low = shortest, high = longest;
                    while (low < high) {
                        int mid = (low + high + 1) / 2;
                        if (fits(ends, mid, k)) low = mid;
                        else high = mid - 1;
                    }
                    total += low - shortest + 1;
                }
                int up = link[v];
                if (up > 0) {
                    TreeSet<Integer> big = sets.get(up);
                    if (big.size() < ends.size()) {
                        TreeSet<Integer> other = big;
                        big = ends;
                        ends = other;
                    }
                    big.addAll(ends);
                    sets.set(up, big);
                }
            }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        System.out.println(countCalls(in.next(), k));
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
