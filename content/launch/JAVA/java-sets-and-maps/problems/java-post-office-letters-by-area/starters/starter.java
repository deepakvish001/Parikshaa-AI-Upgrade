import java.io.*;
import java.util.*;

// Write the class PigeonHoles here.
class PigeonHoles {
    void put(String area, int id) {}
    List<Integer> show(String area) { return new ArrayList<>(); }
    List<Integer> take(String area) { return new ArrayList<>(); }
    int areas() { return 0; }
}

public class Main {
    static void print(StringBuilder out, List<Integer> list) {
        if (list.isEmpty()) out.append("empty");
        for (int i = 0; i < list.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(list.get(i));
        }
        out.append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        PigeonHoles[] counter = {new PigeonHoles(), new PigeonHoles()};
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            PigeonHoles h = counter[in.nextInt() - 1];
            if (op.equals("put")) {
                String area = in.next();
                h.put(area, in.nextInt());
            } else if (op.equals("areas")) {
                out.append(h.areas()).append('\n');
            } else {
                String area = in.next();
                List<Integer> got = op.equals("take") ? h.take(area) : h.show(area);
                print(out, got);
                got.add(0);
            }
        }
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
