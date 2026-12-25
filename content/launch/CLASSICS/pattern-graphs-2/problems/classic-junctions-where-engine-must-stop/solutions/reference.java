import java.io.*;
import java.util.*;

public class Main {
    // Track i goes from from[i] to to[i]. Return the safe junctions in increasing order.
    static int[] safeJunctions(int n, int[] from, int[] to) {
        int m = from.length;
        int[] left = new int[n + 1];
        int[] head = new int[n + 1];
        int[] nextTrack = new int[m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            left[from[i]]++;
            nextTrack[i] = head[to[i]];
            head[to[i]] = i;
        }
        int[] order = new int[n];
        int size = 0;
        for (int j = 1; j <= n; j++)
            if (left[j] == 0) order[size++] = j;
        for (int first = 0; first < size; first++) {
            int at = order[first];  // viz: take
            for (int i = head[at]; i >= 0; i = nextTrack[i]) {
                left[from[i]]--;  // viz: drop
                if (left[from[i]] == 0) order[size++] = from[i];
            }
        }
        int[] found = new int[size];
        int k = 0;
        for (int j = 1; j <= n; j++)
            if (left[j] == 0) found[k++] = j;
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] from = new int[m];
        int[] to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int[] found = safeJunctions(n, from, to);
        StringBuilder out = new StringBuilder();
        out.append(found.length).append('\n');
        for (int i = 0; i < found.length; i++) out.append(i > 0 ? " " : "").append(found[i]);
        System.out.println(out);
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
