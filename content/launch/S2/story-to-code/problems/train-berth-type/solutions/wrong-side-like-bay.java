import java.io.*;
import java.util.*;

public class Main {
    static final String[] TYPES = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};

    // Wrong: uses the "+3 / -3" rule of the main bay for every berth, forgetting that the
    // two side berths (SL, SU) face each other, so berth 7 is said to face berth 4.
    static int facingBerth(int b) {
        int pos = (b - 1) % 8;
        if (pos < 3) return b + 3;
        return b - 3;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int b = in.nextInt();
            out.append(TYPES[(b - 1) % 8]).append(' ').append(facingBerth(b)).append('\n');
        }
        System.out.print(out);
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
