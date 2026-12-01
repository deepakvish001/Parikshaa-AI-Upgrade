import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the count of boxes in int. With many equal weights the count passes 2^31 - 1
    // (C(1000, 4) is about 4 * 10^10) and wraps around to a wrong, often negative, number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        HashMap<Integer, Integer> pairs = new HashMap<>();
        int total = 0;
        for (int k = 2; k + 1 < n; k++) {
            int j = k - 1;
            for (int i = 0; i < j; i++) pairs.merge(w[i] + w[j], 1, Integer::sum);
            for (int l = k + 1; l < n; l++) {
                int need = (int) (t - (w[k] + w[l]));
                total += pairs.getOrDefault(need, 0);
            }
        }
        System.out.println(total);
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
