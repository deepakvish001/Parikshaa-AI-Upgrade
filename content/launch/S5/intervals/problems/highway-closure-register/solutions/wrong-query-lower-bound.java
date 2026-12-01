import java.io.*;
import java.util.*;

public class Main {
    // Wrong: a question looks for the last stretch that starts strictly before p
    // (lowerEntry), so a stretch that starts exactly at p is missed and -1 is printed.
    // The closed road is a TreeMap start -> end of disjoint stretches. Closed stretches that
    // touch are always joined, so no two kept stretches overlap or touch.
    static TreeMap<Integer, Integer> blocks = new TreeMap<>();
    static long total = 0;

    static void closeRoad(int l, int r) {
        // join every stretch with start <= r and end >= l (touching joins)
        Map.Entry<Integer, Integer> e;
        while ((e = blocks.floorEntry(r)) != null && e.getValue() >= l) {
            l = Math.min(l, e.getKey());
            r = Math.max(r, e.getValue());
            total -= e.getValue() - e.getKey();
            blocks.remove(e.getKey());
        }
        blocks.put(l, r);
        total += r - l;
    }

    static void openRoad(int l, int r) {
        // cut every stretch with start < r and end > l (a stretch that only touches is not hit)
        boolean keepL = false, keepR = false;
        int keepLs = 0, keepRe = 0;
        Map.Entry<Integer, Integer> e;
        while ((e = blocks.lowerEntry(r)) != null && e.getValue() > l) {
            if (e.getKey() < l) { keepL = true; keepLs = e.getKey(); }
            if (e.getValue() > r) { keepR = true; keepRe = e.getValue(); }
            total -= e.getValue() - e.getKey();
            blocks.remove(e.getKey());
        }
        if (keepL) { blocks.put(keepLs, l); total += l - keepLs; }
        if (keepR) { blocks.put(r, keepRe); total += keepRe - r; }
    }

    // ops[k] = {kind, a, b} with kind 'C', 'O' or 'Q'. Returns one output line per operation.
    static List<String> closureRegister(int[][] ops) {
        blocks.clear();
        total = 0;
        List<String> out = new ArrayList<>();
        for (int k = 0; k < ops.length; k++) {
            int kind = ops[k][0], a = ops[k][1], b = ops[k][2];
            String line;
            if (kind == 'C') {
                closeRoad(a, b);
                line = blocks.size() + " " + total;
            } else if (kind == 'O') {
                openRoad(a, b);
                line = blocks.size() + " " + total;
            } else {
                Map.Entry<Integer, Integer> e = blocks.lowerEntry(a);
                line = (e != null && e.getValue() > a) ? e.getKey() + " " + e.getValue() : "-1";
            }
            int count = blocks.size();
            out.add(line);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] ops = new int[q][3];
        for (int k = 0; k < q; k++) {
            ops[k][0] = in.next().charAt(0);
            ops[k][1] = in.nextInt();
            if (ops[k][0] != 'Q') ops[k][2] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (String s : closureRegister(ops)) sb.append(s).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
