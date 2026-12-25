import java.io.*;
import java.util.*;

public class Main {
    // paths u[i] -> v[i]; s: start bed of each day; questions (l[j], r[j]).
    static String relayWinners(int n, int[] u, int[] v, int[] s, int[] l, int[] r) {
        int[] head = new int[n + 1], next = new int[u.length];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < u.length; i++) {
            next[i] = head[u[i]];
            head[u[i]] = i;
        }
        int[] code = new int[n + 1];
        for (int bed = n; bed >= 1; bed--) {
            int both = 3;
            for (int e = head[bed]; e >= 0; e = next[e]) both &= code[v[e]];
            code[bed] = head[bed] < 0 ? 2 : 3 ^ both;  // viz: bed
        }
        int d = s.length;
        int[] day = new int[d], flips = new int[d + 1], stop = new int[d + 1];
        for (int i = 0; i < d; i++) {
            day[i] = code[s[i]];
            flips[i + 1] = flips[i] + (day[i] == 1 ? 1 : 0);
        }
        stop[d] = d;
        for (int i = d - 1; i >= 0; i--) stop[i] = (day[i] == 0 || day[i] == 3) ? i : stop[i + 1];
        StringBuilder answer = new StringBuilder();
        for (int j = 0; j < l.length; j++) {
            int first = l[j] - 1, p = stop[first], value = 0;
            if (p < r[j]) value = day[p] & 1;
            else p = r[j];
            answer.append((value + flips[p] - flips[first]) % 2 != 0 ? '1' : '0');
        }
        return answer.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m], s = new int[d], l = new int[q], r = new int[q];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        for (int i = 0; i < d; i++) s[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(relayWinners(n, u, v, s, l, r));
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
