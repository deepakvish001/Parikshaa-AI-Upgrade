import java.io.*;
import java.util.*;

public class Main {
    static long mostFun(int[] a, int[] b) {
        long music = 0, comedy = 0;
        for (int i = 0; i < a.length; i++) {
            long nextMusic = Math.max(music + a[i], comedy);
            comedy = Math.max(comedy + b[i], music);
            music = nextMusic;  // viz: minute
        }
        return Math.max(music, comedy);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(mostFun(a, b));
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
