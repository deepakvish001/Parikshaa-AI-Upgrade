import java.io.*;
import java.util.*;

public class Main {
    static int readRuns(String entry, int fallback) {
        try {
            return (int) Long.parseLong(entry);
        } catch (NumberFormatException e) {
            return fallback;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long total = 0;
        int bad = 0;
        for (int i = 0; i < n; i++) {
            String s = in.next();
            int a = readRuns(s, 0);
            int b = readRuns(s, -1);
            if (a != b) bad++;
            else total += a;
        }
        System.out.println(total + " " + bad);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
