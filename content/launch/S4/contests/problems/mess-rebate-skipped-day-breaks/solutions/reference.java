import java.io.*;
import java.util.*;

public class Main {
    static int rebateDays(int k, String register) {
        int total = 0, skipped = 0;
        String days = register + "E";
        for (int i = 0; i < days.length(); i++) {
            char day = days.charAt(i);
            if (day == 'S') {  // viz: day
                skipped++;
            } else if (day == 'E') {
                if (skipped >= k) total += skipped;
                skipped = 0;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String register = in.next();
        System.out.println(rebateDays(k, register));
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
