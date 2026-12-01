import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the pushes in int. When many students ask for the same room the total reaches
    // about 2 * 10^10, passes 2^31 - 1 and wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        Arrays.sort(a);
        long need = 0;
        int moves = 0;
        for (int i = 0; i < n; i++) {
            long target = Math.max(a[i], need);
            moves += (int) (target - a[i]);
            need = target + 1;
        }
        System.out.println(moves);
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
