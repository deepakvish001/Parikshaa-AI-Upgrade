import java.io.*;
import java.util.*;

public class Main {
    // design[0..n-1]; queries[i] = {l, r}, positions from 1. Return q answers.
    static int[] lonelyDesigns(int n, int[] design, int q, int[][] queries) {
        java.util.SplittableRandom random = new java.util.SplittableRandom();
        java.util.HashMap<Integer, Long> tag = new java.util.HashMap<>();
        java.util.HashMap<Long, Integer> name = new java.util.HashMap<>();
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            Long t = tag.get(design[i]);
            if (t == null) {
                t = random.nextLong();
                tag.put(design[i], t);
                name.put(t, design[i]);
            }
            prefix[i + 1] = prefix[i] ^ t;
        }
        int[] answers = new int[q];
        for (int i = 0; i < q; i++) {
            long mix = prefix[queries[i][1]] ^ prefix[queries[i][0] - 1];
            answers[i] = mix == 0 ? 0 : name.getOrDefault(mix, -1);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] design = new int[n];
        for (int i = 0; i < n; i++) design[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : lonelyDesigns(n, design, q, queries)) out.append(a).append('\n');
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
