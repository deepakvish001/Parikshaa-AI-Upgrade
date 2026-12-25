import java.io.*;
import java.util.*;

public class Main {
    static boolean cancel(List<Integer> bags, int room) {
        if (room >= bags.size()) return bags.remove(Integer.valueOf(room));
        bags.remove(room);
        return true;
    }

    static int wash(List<Integer> bags, int place) {
        if (place > bags.size()) return -1;
        return bags.remove(place - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Integer> bags = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int x = in.nextInt();
            if (op.equals("A")) bags.add(x);
            else if (op.equals("D")) out.append(cancel(bags, x) ? "yes" : "no").append('\n');
            else out.append(wash(bags, x)).append('\n');
        }
        if (bags.isEmpty()) out.append("empty");
        else {
            for (int i = 0; i < bags.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(bags.get(i));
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
