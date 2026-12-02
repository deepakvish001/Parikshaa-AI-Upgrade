import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        HashMap<Integer, Integer> freq = new HashMap<>();
        for (int i = 0; i < n; i++) freq.merge(in.nextInt(), 1, Integer::sum);
        int top = 0, ties = 0;
        for (int f : freq.values()) {
            if (f > top) {
                top = f;
                ties = 1;
            } else if (f == top) {
                ties++;
            }
        }
        // Mistake: (top - 1) * (c + 1) is computed in int; it reaches about 2 * 10^14 and wraps around
        int frame = (top - 1) * (c + 1) + ties;
        System.out.println(Math.max(n, frame));
    }
}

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
