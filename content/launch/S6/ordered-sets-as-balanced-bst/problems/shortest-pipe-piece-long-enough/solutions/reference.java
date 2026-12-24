import java.io.*;
import java.util.*;

public class Main {
    // Return, for each needed length, the piece picked for it (or -1).
    static int[] givePieces(int[] pieces, int[] needs) {
        TreeMap<Integer, Integer> store = new TreeMap<>();
        for (int p : pieces) store.merge(p, 1, Integer::sum);
        int[] answers = new int[needs.length];
        for (int i = 0; i < needs.length; i++) {
            Integer length = store.ceilingKey(needs[i]);  // viz: find
            if (length == null) {
                answers[i] = -1;
                continue;
            }
            if (store.merge(length, -1, Integer::sum) == 0) store.remove(length);
            answers[i] = length;
            if (length > needs[i]) store.merge(length - needs[i], 1, Integer::sum);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] pieces = new int[n];
        int[] needs = new int[q];
        for (int i = 0; i < n; i++) pieces[i] = in.nextInt();
        for (int i = 0; i < q; i++) needs[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : givePieces(pieces, needs)) out.append(answer).append(' ');
        System.out.println(out.toString().trim());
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
