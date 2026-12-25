import java.io.*;
import java.util.*;

public class Main {
    static int sweep(List<Integer> shelf, int today) {
        int removed = 0;
        Iterator<Integer> it = shelf.iterator();
        while (it.hasNext()) {
            if (it.next() < today) {
                it.remove();
                removed++;
                break;
            }
        }
        return removed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Integer> shelf = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int x = in.nextInt();
            if (op.equals("A")) shelf.add(x);
            else out.append(sweep(shelf, x)).append('\n');
        }
        if (shelf.isEmpty()) out.append("empty");
        else {
            for (int i = 0; i < shelf.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(shelf.get(i));
            }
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
