import java.io.*;
import java.util.*;

public class Main {
    static long guideLines(String tanks) {
        long n = tanks.length();
        long total = 0;
        long lastPos = 0;
        char lastKind = 0;
        for (int i = 1; i <= n; i++) {
            char kind = tanks.charAt(i - 1);
            if (kind == '.') continue;
            long starts = kind == lastKind ? i - lastPos : i;
            total += starts * (n - i + 1);  // viz: add
            lastPos = i;
            lastKind = kind;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        System.out.println(guideLines(in.next()));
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
