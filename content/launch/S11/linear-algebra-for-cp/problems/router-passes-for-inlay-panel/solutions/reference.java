import java.io.*;
import java.util.*;

public class Main {
    // panel[i] has '1' for a dark square. Return the passes as {rows, columns}.
    static List<String[]> routerPasses(String[] panel) {
        int n = panel.length, m = panel[0].length();
        BitSet[] basis = new BitSet[m];
        int[] id = new int[m];
        List<String> patterns = new ArrayList<>();
        BitSet[] member = new BitSet[n];
        for (int i = 0; i < n; i++) {
            BitSet v = new BitSet(m), used = new BitSet(n);
            for (int j = 0; j < m; j++)
                if (panel[i].charAt(j) == '1') v.set(j);
            for (int j = v.nextSetBit(0); j >= 0; j = v.nextSetBit(j + 1)) {
                if (basis[j] != null) {
                    v.xor(basis[j]);  // viz: reduce
                    used.flip(id[j]);
                    continue;
                }
                int k = patterns.size();
                basis[j] = v;
                id[j] = k;
                char[] pattern = new char[m];
                for (int c = 0; c < m; c++) pattern[c] = v.get(c) ? '1' : '0';
                patterns.add(new String(pattern));  // viz: keep
                used.set(k);
                break;
            }
            member[i] = used;
        }
        List<String[]> passes = new ArrayList<>();
        for (int k = 0; k < patterns.size(); k++) {
            char[] rows = new char[n];
            for (int i = 0; i < n; i++) rows[i] = member[i].get(k) ? '1' : '0';
            passes.add(new String[] {new String(rows), patterns.get(k)});
        }
        return passes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        String[] panel = new String[n];
        for (int i = 0; i < n; i++) panel[i] = in.next();
        List<String[]> passes = routerPasses(panel);
        StringBuilder sb = new StringBuilder();
        sb.append(passes.size()).append('\n');
        for (String[] p : passes) sb.append(p[0]).append(' ').append(p[1]).append('\n');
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
