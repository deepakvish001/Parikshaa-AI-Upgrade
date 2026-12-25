import java.io.*;
import java.util.*;

public class Main {
    static int[] neededCommands(long[] c) {
        long[] vec = new long[60];
        long[] made = new long[60];
        long replaceable = 0;
        int[] owner = new int[60];
        int size = 0;
        for (int i = 0; i < c.length; i++) {
            long v = c[i];
            long used = 0;
            int top = -1;
            for (int b = 59; b >= 0; b--) {
                if ((v >> b & 1) == 0) continue;
                if (vec[b] == 0) {
                    top = b;
                    break;
                }
                v ^= vec[b];
                used ^= made[b];
            }
            if (top >= 0) {
                vec[top] = v;
                made[top] = used | (1L << size);
                owner[size++] = i + 1;  // viz: keep
            } else {
                replaceable |= used;  // viz: drop
            }
        }
        java.util.ArrayList<Integer> found = new java.util.ArrayList<>();
        for (int k = 0; k < size; k++) {
            if ((replaceable >> k & 1) == 0) found.add(owner[k]);
        }
        return found.stream().mapToInt(Integer::intValue).toArray();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        int[] found = neededCommands(c);
        StringBuilder out = new StringBuilder();
        out.append(found.length).append('\n');
        for (int i = 0; i < found.length; i++) out.append(found[i]).append(i + 1 < found.length ? " " : "\n");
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
