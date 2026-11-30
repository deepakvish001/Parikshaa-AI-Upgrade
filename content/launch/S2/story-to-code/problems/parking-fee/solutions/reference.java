import java.io.*;
import java.util.*;

public class Main {
    // "HH:MM" -> minutes after midnight: 09:50 is 9 * 60 + 50 = 590.
    static int minutesOf(String t) {
        int h = Integer.parseInt(t.substring(0, 2));
        int m = Integer.parseInt(t.substring(3, 5));
        return h * 60 + m;
    }

    // 20 covers the first hour, even a stay of 0 minutes.
    static int feeFor(int stay) {
        if (stay <= 60) return 20;
        int extra = stay - 60;
        int halves = (extra + 29) / 30;  // every started half hour counts
        return 20 + 10 * halves;
    }

    static int[] parkingFees(String[] enter, String[] leave) {
        int n = enter.length;
        int[] fees = new int[n];
        for (int i = 0; i < n; i++) {
            int stay = minutesOf(leave[i]) - minutesOf(enter[i]);
            fees[i] = feeFor(stay);  // viz: fee
        }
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
