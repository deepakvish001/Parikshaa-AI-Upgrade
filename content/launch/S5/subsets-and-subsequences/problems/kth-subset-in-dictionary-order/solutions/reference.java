import java.io.*;
import java.util.*;

public class Main {
    // Leap of faith: out gets the k-th list (in dictionary order) among the non-empty
    // increasing lists made of the numbers lo..n.
    // The lists that start with j number 2^(n - j): [j] alone, then j followed by a list from j+1..n.
    // 2^(n - j) can be 2^59, so it is a long shift: 1L << (n - j), never 1 << (n - j).
    static void kthList(int lo, int n, long k, List<Integer> out) {
        int j = lo;
        long block = 1L << (n - j);
        while (k > block) {
            k -= block;  // viz: skip
            j++;
            block = 1L << (n - j);
        }
        out.add(j);  // viz: take
        // Inside the block of j, the first list is [j] alone (a prefix comes before its extensions).
        if (k == 1) {
            return;  // viz: stop
        }
        // Otherwise skip [j] and find list k - 1 among the lists made of j+1..n.
        kthList(j + 1, n, k - 1, out);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            List<Integer> out = new ArrayList<>();
            kthList(1, n, k, out);
            for (int p = 0; p < out.size(); p++) {
                if (p > 0) sb.append(' ');
                sb.append(out.get(p));
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
