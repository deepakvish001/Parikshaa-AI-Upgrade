import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String hs = in.next();
        int dot = hs.indexOf('.');
        long h = Long.parseLong(hs.substring(0, dot)) * 100 + Long.parseLong(hs.substring(dot + 1));   // H in hundredths
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        long ans = -1;
        // TODO: the smallest speed whose run ends within h hundredths, or -1
        System.out.println(ans);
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
