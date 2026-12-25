import java.io.*;
import java.util.*;

public class Main {
    // kinds.charAt(i - 1) is the kind of job i; rules[i] is {a, b}.
    static int fewestShifts(int n, String kinds, int[][] rules) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1], shift = new int[n + 1], queue = new int[n];
        for (int[] r : rules) {
            after.get(r[0]).add(r[1]);
            waiting[r[1]]++;
        }
        int size = 0, best = 0;
        for (int x = 1; x <= n; x++) {
            shift[x] = kinds.charAt(x - 1) == 'D' ? 1 : 2;
            if (waiting[x] == 0) queue[size++] = x;
        }
        for (int i = 0; i < size; i++) {
            int x = queue[i];
            for (int y : after.get(x)) {
                int need = shift[x] + (kinds.charAt(x - 1) != kinds.charAt(y - 1) ? 1 : 0);
                shift[y] = Math.max(shift[y], need);  // viz: push
                if (--waiting[y] == 0) queue[size++] = y;
            }
        }
        if (size < n) return -1;
        for (int s : shift) best = Math.max(best, s);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String kinds = in.next();
        int[][] rules = new int[m][2];
        for (int[] r : rules) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        System.out.println(fewestShifts(n, kinds, rules));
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
