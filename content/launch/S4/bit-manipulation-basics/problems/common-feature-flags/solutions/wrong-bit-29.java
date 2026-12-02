import java.io.*;
import java.util.*;

// Mistake: counts users per feature with "b < 29", so feature 29, the highest one, is never
// counted as an "exactly 1 user" feature.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int allAnd = -1, anyOr = 0;
        int[] users = new int[30];
        for (int i = 0; i < n; i++) {
            int m = in.nextInt();
            allAnd &= m;
            anyOr |= m;
            for (int b = 0; b < 29; b++) users[b] += (m >> b) & 1;
        }
        int once = 0;
        for (int b = 0; b < 29; b++) if (users[b] == 1) once++;
        System.out.println(allAnd + " " + anyOr + " " + once);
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
