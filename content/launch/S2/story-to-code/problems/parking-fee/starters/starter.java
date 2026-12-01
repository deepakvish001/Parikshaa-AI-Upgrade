import java.io.*;
import java.util.*;

public class Main {
    // enter[i] and leave[i] are "HH:MM" strings for car i.
    // Return the fee of every car, in the same order.
    static int[] parkingFees(String[] enter, String[] leave) {
        int n = enter.length;
        int[] fees = new int[n];
        // TODO: your code here
        return fees;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] enter = new String[n];
        String[] leave = new String[n];
        for (int i = 0; i < n; i++) enter[i] = in.next();
        for (int i = 0; i < n; i++) leave[i] = in.next();
        int[] fees = parkingFees(enter, leave);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(fees[i]);
        }
        System.out.println(out);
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
