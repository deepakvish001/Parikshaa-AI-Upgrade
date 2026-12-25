import java.io.*;
import java.util.*;

public class Main {
    static class Nurse {
        final int nights;
        Nurse(int nights) { this.nights = nights; }
    }

    static class SeniorNurse extends Nurse {
        final int juniors;
        SeniorNurse(int nights, int juniors) { super(nights); this.juniors = juniors; }
    }

    static class Doctor {
        final boolean onCall;
        final int surgeries;
        Doctor(boolean onCall, int surgeries) { this.onCall = onCall; this.surgeries = surgeries; }
    }

    static class Porter {
    }

    static class Ledger {
        private final Object[] places;
        private long sum;
        private java.util.LinkedList<Object> list;

        Ledger(Object[] places) {
            this.places = places;
            for (Object o : places) sum += points(o);
        }

        static long points(Object o) {
            if (o == null) return 0;
            if (o instanceof SeniorNurse s) return 3L * s.nights + 10L * s.juniors;
            if (o instanceof Nurse n) return 3L * n.nights;
            if (o instanceof Doctor d && d.onCall) return 50 + 20L * d.surgeries;
            if (o instanceof Doctor d) return 5L * d.surgeries;
            if (o instanceof Integer x) return x > 0 ? x : 0;
            if (o instanceof String w) return 2L * w.length();
            return 1;
        }

        long of(int i) {
            return points(places[i - 1]);
        }

        void replace(int i, Object o) {
            sum += points(o) - points(places[i - 1]);
            places[i - 1] = o;
        }

        long total() {
            list = list != null ? list : new java.util.LinkedList<>(java.util.Arrays.asList(places));
            long s = 0;
            for (int i = 0; i < list.size(); i++) s += points(list.get(i));
            return sum + (s - s);
        }
    }

    static Object read(In in) throws IOException {
        String k = in.next();
        if (k.equals("N")) return new Nurse(in.nextInt());
        if (k.equals("S")) {
            int nights = in.nextInt();
            return new SeniorNurse(nights, in.nextInt());
        }
        if (k.equals("D")) {
            boolean call = in.nextInt() == 1;
            return new Doctor(call, in.nextInt());
        }
        if (k.equals("I")) return in.nextInt();
        if (k.equals("W")) return in.next();
        return k.equals("P") ? new Porter() : null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Object[] places = new Object[n];
        for (int i = 0; i < n; i++) places[i] = read(in);
        Ledger ledger = new Ledger(places);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("t")) {
                out.append(ledger.total()).append('\n');
            } else if (op.equals("p")) {
                out.append(ledger.of(in.nextInt())).append('\n');
            } else {
                int i = in.nextInt();
                ledger.replace(i, read(in));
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
