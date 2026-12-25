import java.io.*;
import java.util.*;

public class Main {
    // Fill codes with n lists of nights, numbered from 1, and return m.
    static int nightSignals(int n, int k, List<int[]> codes) {
        int m = 0;
        while (true) {
            m++;
            long need = n, cost = 0, many = 1;
            for (int w = 1; w <= m && need > 0; w++) {
                many = many * (m - w + 1) / w;
                long take = Math.min(many, need);
                need -= take;
                cost += take * w;
            }
            if (need == 0 && cost <= (long) m * k) break;
        }
        long left = n, many = 1;
        for (int w = 1; left > 0; w++) {
            many = many * (m - w + 1) / w;
            int r = (int) Math.min(many, left);
            left -= r;
            if (w == m) {
                int[] all = new int[m];
                for (int d = 0; d < m; d++) all[d] = d + 1;
                codes.add(all);
                continue;
            }
            int[] base = new int[w], turned = new int[w];
            for (int j = 0; j < w; j++) base[j] = j;
            while (r > 0) {
                int i = w - 1;
                while (i > 0 && base[i] == m - w + i) i--;
                if (i == 0) break;
                base[i]++;
                for (int j = i + 1; j < w; j++) base[j] = base[j - 1] + 1;
                int size = m;
                boolean smallest = true;
                for (int first = 1; first < w; first++) {
                    for (int j = 0; j < w; j++) turned[j] = (base[(first + j) % w] - base[first] + m) % m;
                    int order = Arrays.compare(turned, base);
                    if (order < 0) {
                        smallest = false;
                        break;
                    }
                    if (order == 0) {
                        size = base[first];
                        break;
                    }
                }
                if (!smallest) continue;
                if (size > r) break;
                for (int t = 0; t < size; t++) {
                    int[] code = new int[w];
                    for (int j = 0; j < w; j++) code[j] = (base[j] + t) % m + 1;
                    codes.add(code);  // viz: turn
                }
                r -= size;
            }
            int a = m, b = w;
            while (b != 0) {
                int rest = a % b;
                a = b;
                b = rest;
            }
            for (int j = 0; j < r; j++) {
                int t = (int) (((long) j * w + j / (m / a)) % m);
                int[] code = new int[w];
                for (int d = 0; d < w; d++) code[d] = (t + d) % m + 1;
                codes.add(code);  // viz: block
            }
        }
        return m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            List<int[]> codes = new ArrayList<>();
            out.append(nightSignals(n, k, codes)).append('\n');
            for (int[] c : codes) {
                out.append(c.length);
                for (int d : c) out.append(' ').append(d);
                out.append('\n');
            }
        }
        System.out.print(out);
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
