import java.io.*;
import java.util.*;

abstract class Effect {
    abstract long apply(long x);
}

// Write the class Effects here.
class Effects {
    static Effect make(String kind, int k) {
        return null;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Effect> all = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("M")) {
                String kind = in.next();
                all.add(Effects.make(kind, in.nextInt()));
            } else if (op.equals("U")) {
                Effect e = all.get(in.nextInt() - 1);
                out.append(e.apply(in.nextLong())).append('\n');
            } else {
                int m = in.nextInt();
                Effect[] chain = new Effect[m];
                for (int t = 0; t < m; t++) chain[t] = all.get(in.nextInt() - 1);
                long x = in.nextLong();
                for (Effect e : chain) x = e.apply(x);
                out.append(x).append('\n');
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
