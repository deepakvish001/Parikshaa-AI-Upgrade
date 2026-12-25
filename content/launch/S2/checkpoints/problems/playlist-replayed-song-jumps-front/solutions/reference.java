import java.io.*;
import java.util.*;

public class Main {
    static int[] replaySongs(int n, int[] ks) {
        int[] songs = new int[n];
        for (int i = 0; i < n; i++) songs[i] = i + 1;
        for (int k : ks) {
            int chosen = songs[k - 1];
            for (int i = k - 1; i > 0; i--) {
                songs[i] = songs[i - 1];  // viz: shift
            }
            songs[0] = chosen;  // viz: top
        }
        return songs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] ks = new int[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : replaySongs(n, ks)) out.append(x).append(' ');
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
