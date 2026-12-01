import java.io.*;
import java.util.*;

public class Main {
    static class Counter {
        static long total = 0;
        long sold = 0;
        void inc() { sold++; total++; }
    }

    // Bug: Arrays.fill puts the SAME object in every slot (it copies one reference k + 1 times),
    // so every counter is really one counter and get(i) prints the count of all of them.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int k = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        Counter[] counters = new Counter[k + 1];
        Arrays.fill(counters, new Counter());
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            String op = in.sval;
            if (op.equals("total")) {
                out.append(Counter.total).append('\n');
            } else {
                in.nextToken();
                int i = (int) in.nval;
                if (op.equals("inc")) counters[i].inc();
                else out.append(counters[i].sold).append('\n');
            }
        }
        System.out.print(out);
    }
}
