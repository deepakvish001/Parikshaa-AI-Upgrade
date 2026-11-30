import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares with >=, so on a tie the later student takes over and the LAST top
    // student of each house is printed instead of the first.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        String[] name = new String[n];
        int[] house = new int[n];
        int[] pts = new int[n];
        for (int i = 0; i < n; i++) {
            name[i] = in.next();
            house[i] = in.nextInt();
            pts[i] = in.nextInt();
        }
        int[] best = new int[h + 1];
        Arrays.fill(best, -1);
        for (int i = 0; i < n; i++) {
            int k = house[i];
            if (best[k] == -1 || pts[i] >= pts[best[k]]) best[k] = i;
        }
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= h; k++) {
            if (best[k] == -1) out.append("NONE\n");
            else out.append(name[best[k]]).append(' ').append(pts[best[k]]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
