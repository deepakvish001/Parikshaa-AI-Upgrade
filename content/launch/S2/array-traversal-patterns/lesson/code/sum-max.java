import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long sum = 0;
        int best = 0;                       // index of the maximum, starting from box 0
        for (int i = 0; i < n; i++) {
            sum += a[i];
            if (a[i] > a[best]) best = i;   // strict >: the first maximum wins
        }
        System.out.println("sum " + sum);
        System.out.println("max " + a[best] + " at index " + best);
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
}
