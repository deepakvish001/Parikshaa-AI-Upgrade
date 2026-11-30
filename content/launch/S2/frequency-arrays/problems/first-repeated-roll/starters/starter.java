import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000000;
    static int[] cnt = new int[MAXV + 1];  // made once, as a static field

    // Return the first roll number (in scan order) that is scanned for the second time,
    // or -1 if no roll number is scanned twice.
    static int firstRepeated(int[] rolls) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] rolls = new int[n];
        for (int i = 0; i < n; i++) rolls[i] = in.nextInt();
        System.out.println(firstRepeated(rolls));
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
