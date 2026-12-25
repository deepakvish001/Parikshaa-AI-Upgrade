import java.io.*;
import java.util.*;

public class Main {
    static int countWeighable(int[] w) {
        int total = 0;
        for (int block : w) total += block;
        boolean[] reach = new boolean[total + 1];
        reach[0] = true;
        int top = 0;
        for (int block : w) {
            boolean[] later = reach.clone();
            for (int d = 0; d <= top; d++)
                if (reach[d]) {
                    later[d + block] = true;
                    later[Math.abs(d - block)] = true;
                }
            top += block;
            reach = later;  // viz: block
        }
        int found = 0;
        for (int d = 1; d <= total; d++) if (reach[d]) found++;
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(countWeighable(w));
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
