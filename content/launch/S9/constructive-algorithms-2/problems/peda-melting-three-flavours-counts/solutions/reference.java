import java.io.*;
import java.util.*;

public class Main {
    // Return the letters in order, or null when impossible.
    static String meltPlan(int a, int b, int c, int x, int y, int z) {
        int[] have = {a, b, c}, want = {x, y, z}, gap = new int[3];
        for (int i = 0; i < 3; i++) gap[i] = have[i] - want[i];
        if ((gap[0] - gap[1]) % 3 != 0 || (gap[0] - gap[2]) % 3 != 0) return null;
        int m = Math.max(gap[0], Math.max(gap[1], gap[2]));
        if (m == 0) return "";
        int present = (a > 0 ? 1 : 0) + (b > 0 ? 1 : 0) + (c > 0 ? 1 : 0);
        if (present < 2) return null;
        int[] times = new int[3];
        for (int i = 0; i < 3; i++) times[i] = (m - gap[i]) / 3;
        StringBuilder out = new StringBuilder();
        for (int step = 0; step < m; step++) {
            int best = 0;
            while (!(times[best] > 0 && have[(best + 1) % 3] > 0 && have[(best + 2) % 3] > 0)) best++;
            times[best]--;
            for (int i = 0; i < 3; i++) have[i]--;
            have[best] += 3;
            out.append("KPC".charAt(best));  // viz: melt
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        int x = in.nextInt(), y = in.nextInt(), z = in.nextInt();
        String out = meltPlan(a, b, c, x, y, z);
        if (out == null) {
            System.out.println(-1);
            return;
        }
        System.out.println(out.length());
        if (out.length() > 0) System.out.println(out);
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
