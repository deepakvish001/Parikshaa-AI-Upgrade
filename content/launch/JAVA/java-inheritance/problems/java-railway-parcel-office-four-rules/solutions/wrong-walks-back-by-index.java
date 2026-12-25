import java.io.*;
import java.util.*;

public class Main {
    static class Parcel {
        final int weight;
        Parcel(int weight) { this.weight = weight; }
    }

    static class Fragile extends Parcel {
        final int layers;
        Fragile(int weight, int layers) { super(weight); this.layers = layers; }
    }

    static class Office {
        long rate = 10;
        final long seal;
        private final java.util.LinkedList<Long> sums = new java.util.LinkedList<>(java.util.List.of(0L));

        Office() {
            seal = header();
        }

        long header() {
            return 500 + rate;
        }

        long stamp(Parcel p) {
            long cost = p.weight * rate;
            if (p instanceof Fragile f) cost += 2 * f.layers;
            return cost;
        }

        long stamp(Fragile f) {
            return 30 + stamp((Parcel) f);
        }

        void keep(long amount) {
            sums.add(sums.get(sums.size() - 1) + amount);
        }

        long lastSum(int k) {
            int n = sums.size() - 1;
            long s = 0;
            for (int i = n - Math.min(k, n) + 1; i <= n; i++) s += sums.get(i) - sums.get(i - 1);
            return s;
        }
    }

    static class ExpressOffice extends Office {
        long rate = 25;

        @Override
        long header() {
            return 100 + rate;
        }

        @Override
        long stamp(Parcel p) {
            return super.stamp(p) + p.weight * rate;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Office plain = new Office();
        Office express = new ExpressOffice();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("z")) {
                out.append(plain.seal).append(' ').append(plain.header()).append(' ')
                        .append(express.seal).append(' ').append(express.header()).append('\n');
            } else if (op.equals("x")) {
                ((ExpressOffice) express).rate = in.nextInt();
            } else {
                Office office = in.next().equals("O") ? plain : express;
                if (op.equals("r")) {
                    office.rate = in.nextInt();
                } else if (op.equals("l")) {
                    out.append(office.lastSum(in.nextInt())).append('\n');
                } else {
                    String slip = in.next();
                    int w = in.nextInt();
                    long cost;
                    if (slip.equals("P")) {
                        cost = office.stamp(new Parcel(w));
                    } else if (slip.equals("F")) {
                        Fragile f = new Fragile(w, in.nextInt());
                        cost = office.stamp(f);
                    } else {
                        Parcel p = new Fragile(w, in.nextInt());
                        cost = office.stamp(p);
                    }
                    office.keep(cost);
                    out.append(cost).append('\n');
                }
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
