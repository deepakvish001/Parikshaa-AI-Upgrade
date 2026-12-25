import java.io.*;
import java.util.*;

public class Main {
    // Return the finished ring of n letters, or "" if no painting has turn score d.
    static String paintRing(int n, int d, String ring) {
        String order = "RYG";
        int[] colour = new int[n];
        int[] fixedAt = new int[n];
        int m = 0;
        for (int i = 0; i < n; i++) {
            colour[i] = order.indexOf(ring.charAt(i));
            if (colour[i] >= 0) fixedAt[m++] = i;
        }
        if (m == 0) {
            colour[0] = 0;
            fixedAt[m++] = 0;
        }
        int[][] stretches = new int[m][];
        long total = 0;
        for (int k = 0; k < m; k++) {
            int start = fixedAt[k], end = fixedAt[(k + 1) % m];
            int length = (end - start - 1 + n) % n + 1;
            int rest = (colour[end] - colour[start] + 3) % 3;
            if (rest % 2 != length % 2) rest += 3;
            int low = -length + (rest + length) % 6;
            if (low > length) return "";
            int high = length - ((length - rest) % 6 + 6) % 6;
            stretches[k] = new int[] {start, length, low, high};  // viz: cut
            total += low;
        }
        long extra = d - total;
        if (extra < 0 || extra % 6 != 0) return "";
        for (int[] s : stretches) {
            int start = s[0], length = s[1], low = s[2], high = s[3];
            int add = (int) Math.min(extra, high - low);
            extra -= add;
            int ups = (length + low + add) / 2;
            int now = colour[start];
            for (int step = 1; step < length; step++) {
                now = (now + (step <= ups ? 1 : 2)) % 3;
                colour[(start + step) % n] = now;  // viz: paint
            }
        }
        if (extra != 0) return "";
        StringBuilder answer = new StringBuilder();
        for (int i = 0; i < n; i++) answer.append(order.charAt(colour[i]));
        return answer.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        String answer = paintRing(n, d, in.next());
        System.out.println(answer.isEmpty() ? "-1" : answer);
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
