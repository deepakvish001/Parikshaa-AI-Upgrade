import java.io.*;
import java.util.*;

// Mistake: marks the room, then follows its note without Math.abs. The note is negative now,
// so the next index is negative and the array access throws ArrayIndexOutOfBoundsException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        for (int r = 1; r <= n; r++) a[r] = in.nextInt();
        int r = 1;
        int count = 0;
        while (a[r] > 0) {
            a[r] = -a[r];
            count++;
            r = a[r];
        }
        System.out.println(count + " " + r);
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
