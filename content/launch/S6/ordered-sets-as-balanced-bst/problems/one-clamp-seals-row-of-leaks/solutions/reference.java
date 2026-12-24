import java.io.*;
import java.util.*;

public class Main {
    // kind[i], x[i], w[i] are one event. Return {p, sealed} for every clamp.
    static List<int[]> fixLeaks(String[] kind, int[] x, int[] w) {
        TreeSet<Integer> leaks = new TreeSet<>();
        List<int[]> answers = new ArrayList<>();
        for (int i = 0; i < kind.length; i++) {
            if (kind[i].equals("leak")) {
                leaks.add(x[i]);
                continue;
            }
            Integer at = leaks.ceiling(x[i]);  // viz: find
            if (at == null) {
                answers.add(new int[] {-1, 0});
                continue;
            }
            int p = at, sealed = 0;
            long end = (long) p + w[i];
            while (at != null && at <= end) {
                leaks.remove(at);
                sealed++;
                at = leaks.higher(at);
            }
            answers.add(new int[] {p, sealed});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] kind = new String[q];
        int[] x = new int[q];
        int[] w = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next();
            x[i] = in.nextInt();
            if (kind[i].equals("clamp")) w[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] pair : fixLeaks(kind, x, w)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
