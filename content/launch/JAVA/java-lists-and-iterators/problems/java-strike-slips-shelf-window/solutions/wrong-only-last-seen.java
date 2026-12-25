import java.io.*;
import java.util.*;

public class Main {
    static void strike(List<Integer> part) {
        ListIterator<Integer> it = part.listIterator();
        int kept = 0;
        while (it.hasNext()) {
            if (it.next() != 0) {
                kept++;
                continue;
            }
            it.remove();
            if (kept > 0) {
                it.previous();
                it.remove();
                kept = 0;
            }
            if (it.hasNext()) {
                if (it.next() != 0) it.remove();
                else it.previous();
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        LinkedList<Integer> line = new LinkedList<>();
        for (int i = 0; i < n; i++) line.add(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            strike(line.subList(l - 1, r));
            out.append(line.size()).append('\n');
        }
        if (line.isEmpty()) out.append("EMPTY");
        boolean first = true;
        for (int x : line) {
            if (!first) out.append(' ');
            out.append(x);
            first = false;
        }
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
