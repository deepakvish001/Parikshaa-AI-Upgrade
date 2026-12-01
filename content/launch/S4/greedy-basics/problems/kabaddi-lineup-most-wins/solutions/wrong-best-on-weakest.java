import java.io.*;
import java.util.*;

// Wrong greedy: our strongest raiders go first, and each takes the weakest defender left, "to be sure of a win".
// That wastes a strong raider on a defender a weak raider could also beat, so a strong defender is left unbeaten.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) r[i] = in.nextInt();
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        Arrays.sort(r);
        Arrays.sort(d);
        int wins = 0, weakest = 0;
        for (int k = n - 1; k >= 0; k--) {
            if (r[k] > d[weakest]) {
                wins++;
                weakest++;
            } else {
                break;   // the weakest defender left is too strong for every raider left
            }
        }
        System.out.println(wins);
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
