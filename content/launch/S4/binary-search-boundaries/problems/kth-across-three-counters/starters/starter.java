import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n1 = in.nextInt(), n2 = in.nextInt(), n3 = in.nextInt(), q = in.nextInt();
        int[] L1 = new int[n1], L2 = new int[n2], L3 = new int[n3];   // the 3 timing counters' lists, each sorted
        for (int i = 0; i < n1; i++) L1[i] = in.nextInt();
        for (int i = 0; i < n2; i++) L2[i] = in.nextInt();
        for (int i = 0; i < n3; i++) L3[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int p1 = in.nextInt(), p2 = in.nextInt(), p3 = in.nextInt(), k = in.nextInt();
            // TODO: the k-th smallest time among the first p1, p2, p3 times of the 3 heats
            sb.append(0).append('\n');
        }
        System.out.print(sb);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
