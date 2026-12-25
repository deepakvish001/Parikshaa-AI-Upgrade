import java.io.*;
import java.util.*;

public class Main {
    // Return one value for each match.
    static long[] bestStreaks(int[] points, long fee) {
        long plain = 0, shielded = -1000000000000000000L;
        long[] answer = new long[points.length];
        for (int i = 0; i < points.length; i++) {
            int p = points[i];
            long wasPlain = plain, wasShielded = shielded;
            plain = Math.max(p, wasPlain + p);
            shielded = Math.max(wasShielded + p, Math.max(wasPlain, 0L) - fee);
            answer[i] = Math.max(plain, shielded);  // viz: match
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long fee = in.nextLong();
        int[] points = new int[n];
        for (int i = 0; i < n; i++) points[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : bestStreaks(points, fee)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
