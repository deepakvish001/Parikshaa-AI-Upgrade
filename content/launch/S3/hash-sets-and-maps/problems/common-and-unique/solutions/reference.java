import java.io.*;
import java.util.*;

public class Main {
    static void addLine(StringBuilder out, List<Integer> ids) {
        out.append(ids.size());
        for (int x : ids) out.append(' ').append(x);
        out.append('\n');
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), m = nextInt(in);
        // A set keeps each id once, so repeats disappear here.
        HashSet<Integer> sa = new HashSet<>(2 * n), sb = new HashSet<>(2 * m);
        for (int i = 0; i < n; i++) sa.add(nextInt(in));
        for (int i = 0; i < m; i++) sb.add(nextInt(in));
        List<Integer> both = new ArrayList<>(), onlyA = new ArrayList<>(), onlyB = new ArrayList<>();
        for (int x : sa) {
            if (sb.contains(x)) both.add(x);   // viz: both
            else onlyA.add(x);   // viz: only-a
        }
        for (int x : sb) {
            if (!sa.contains(x)) onlyB.add(x);   // viz: only-b
        }
        // A HashSet has no order we can rely on: sort before printing.
        StringBuilder out = new StringBuilder();
        for (List<Integer> ids : List.of(both, onlyA, onlyB)) {
            Collections.sort(ids);
            addLine(out, ids);   // viz: line
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
