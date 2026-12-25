import java.io.*;
import java.util.*;

public class Main {
    // Return at most K turns.
    static List<Integer> stampRing(int m, int[] p, int K) {
        int n = p.length;
        int rounds = (int) Math.ceil((double) m / n * Math.log(n));
        long x = 20011;
        while (true) {
            boolean[] done = new boolean[m];
            List<Integer> turns = new ArrayList<>();
            for (int r = 0; r < rounds; r++) {
                x = x * 48271 % 2147483647;
                int t = (int) (x % m);
                turns.add(t);  // viz: chance
                for (int tooth : p) done[(tooth + t) % m] = true;
            }
            int peg = 0;
            while (peg < m && done[peg]) peg++;
            while (peg < m && turns.size() < K) {
                int t = (peg - p[0] + m) % m;
                turns.add(t);  // viz: repair
                for (int tooth : p) done[(tooth + t) % m] = true;
                while (peg < m && done[peg]) peg++;
            }
            if (peg == m) return turns;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), K = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        List<Integer> turns = stampRing(m, p, K);
        StringBuilder out = new StringBuilder();
        out.append(turns.size()).append('\n');
        for (int t : turns) out.append(t).append(' ');
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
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
