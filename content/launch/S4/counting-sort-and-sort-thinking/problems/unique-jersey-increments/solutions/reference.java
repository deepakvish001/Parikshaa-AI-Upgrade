import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);   // requested rooms, smallest first
        long need = 0;    // the smallest room the next student may get (every room below it is taken)
        long moves = 0;   // pushes so far
        for (int i = 0; i < n; i++) {
            long target = Math.max(a[i], need);   // the student's own room, or the first free room above
            moves += target - a[i];
            need = target + 1;   // viz: room
        }
        System.out.println(moves);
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
