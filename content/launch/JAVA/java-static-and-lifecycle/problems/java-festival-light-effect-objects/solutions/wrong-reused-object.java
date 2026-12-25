import java.io.*;
import java.util.*;

abstract class Effect {
    abstract long apply(long x);
}

class Effects {
    static Map<String, Effect> cache = new HashMap<>();

    static Effect make(String kind, int k) {
        return cache.computeIfAbsent(kind + " " + k, s -> create(kind, k));
    }

    static Effect create(String kind, int k) {
        if (kind.equals("add")) {
            return new Effect() {
                long apply(long x) {
                    return x + k;
                }
            };
        }
        if (kind.equals("cap")) {
            return new Effect() {
                long apply(long x) {
                    return Math.min(x, k);
                }
            };
        }
        if (kind.equals("rise")) {
            return new Effect() {
                private long used = 0;

                long apply(long x) {
                    used++;
                    return x + k * used;
                }
            };
        }
        return new Effect() {
            private long last = k;

            long apply(long x) {
                long old = last;
                last = x;
                return old;
            }
        };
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
