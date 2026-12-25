import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the rocket on stand i (1-based). Return the beats, each a list of {i, j}.
    static List<List<int[]>> swapBeats(int n, int[] p) {
        boolean[] seen = new boolean[n + 1];
        List<int[]> first = new ArrayList<>(), second = new ArrayList<>();
        int[] loop = new int[n];
        for (int start = 1; start <= n; start++) {
            int len = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                loop[len++] = at;  // viz: walk
            }
            for (int j = 1; j < (len + 1) / 2; j++) first.add(new int[] {loop[j], loop[len - j]});  // viz: first
            for (int j = 0; j < len; j++) {
                int other = ((1 - j) % len + len) % len;
                if (j < other) second.add(new int[] {loop[j], loop[other]});  // viz: second
            }
        }
        List<List<int[]>> beats = new ArrayList<>();
        if (!first.isEmpty()) beats.add(first);
        if (!second.isEmpty()) beats.add(second);
        return beats;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        List<List<int[]>> beats = swapBeats(n, p);
        StringBuilder sb = new StringBuilder();
        sb.append(beats.size()).append('\n');
        for (List<int[]> beat : beats) {
            sb.append(beat.size()).append('\n');
            for (int[] pr : beat) sb.append(pr[0]).append(' ').append(pr[1]).append('\n');
        }
        System.out.print(sb);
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
