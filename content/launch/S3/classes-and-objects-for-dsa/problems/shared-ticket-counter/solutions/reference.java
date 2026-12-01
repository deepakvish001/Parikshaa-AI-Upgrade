import java.io.*;

public class Main {
    // Each Counter owns its own count (instance field). The total belongs to the class (static field):
    // one value shared by all counters, updated inside inc(), so getTotal() is O(1).
    static class Counter {
        private static long total = 0;
        private long sold = 0;

        void inc() {
            sold++;
            total++;
        }

        long get() { return sold; }

        static long getTotal() { return total; }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int k = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        Counter[] counters = new Counter[k + 1];
        for (int i = 1; i <= k; i++) counters[i] = new Counter();   // one new object per slot
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            String op = in.sval;
            if (op.equals("inc")) {
                in.nextToken();
                Counter c = counters[(int) in.nval];   // c and counters[i] are the same object
                c.inc();
                long mine = c.get(), total = Counter.getTotal();   // viz: inc
            } else if (op.equals("get")) {
                in.nextToken();
                out.append(counters[(int) in.nval].get()).append('\n');   // viz: get
            } else {
                out.append(Counter.getTotal()).append('\n');              // viz: total
            }
        }
        System.out.print(out);
    }
}
