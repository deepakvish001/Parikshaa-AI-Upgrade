import java.io.*;
import java.util.*;

public class Main {
    static int value(int d, int place) {
        if (place % 3 == 0) {
            int t = d * 3;
            return t / 10 + t % 10;
        }
        return d;
    }

    // Return {smallest digit that works, how many digits work}, or {-1, 0}.
    static int[] fitDigit(String code) {
        int n = code.length(), hole = 0;
        long total = 0;
        for (int place = 1; place <= n; place++) {
            char ch = code.charAt(n - place);
            if (ch == '?') hole = place;  // viz: hole
            else total += value(ch - '0', place);  // viz: add
        }
        int first = -1, ways = 0;
        for (int d = 0; d < 10; d++) {
            if ((total + value(d, hole)) % 10 == 0) {
                if (ways == 0) first = d;
                ways++;
            }
        }
        return new int[] {first, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] answer = fitDigit(in.next());
        System.out.println(answer[0] + " " + answer[1]);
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
