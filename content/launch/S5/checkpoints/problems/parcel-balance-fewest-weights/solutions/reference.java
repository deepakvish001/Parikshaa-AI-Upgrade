import java.io.*;
import java.util.*;

public class Main {
    static void place(int[] w, int i, int total, int used, HashMap<Integer, Integer> best) {
        if (i == w.length) {
            best.merge(total, used, Math::min);
            return;
        }
        place(w, i + 1, total, used, best);
        place(w, i + 1, total + w[i], used + 1, best);
        place(w, i + 1, total - w[i], used + 1, best);
    }

    // Return the answer for every parcel.
    static int[] fewestWeights(int[] weights, int[] parcels) {
        HashMap<Integer, Integer> best = new HashMap<>();
        place(weights, 0, 0, 0, best);
        int[] out = new int[parcels.length];
        for (int k = 0; k < parcels.length; k++) {
            out[k] = best.getOrDefault(parcels[k], -1);  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] weights = new int[n], parcels = new int[q];
        for (int i = 0; i < n; i++) weights[i] = in.nextInt();
        for (int i = 0; i < q; i++) parcels[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : fewestWeights(weights, parcels)) out.append(out.length() > 0 ? " " : "").append(v);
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
