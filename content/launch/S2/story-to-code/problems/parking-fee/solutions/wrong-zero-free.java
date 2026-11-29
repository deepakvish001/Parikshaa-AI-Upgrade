import java.io.*;
import java.util.*;

public class Main {
    static int minutesOf(String t) {
        return Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3, 5));
    }

    // Wrong: lets a car that leaves in the same minute go for free. The rule says the
    // first 20 is paid even for a stay of 0 minutes.
    static int feeFor(int stay) {
        if (stay == 0) return 0;
        if (stay <= 60) return 20;
        return 20 + 10 * ((stay - 60 + 29) / 30);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] enter = new String[n];
        String[] leave = new String[n];
        for (int i = 0; i < n; i++) enter[i] = in.next();
        for (int i = 0; i < n; i++) leave[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(feeFor(minutesOf(leave[i]) - minutesOf(enter[i])));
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
