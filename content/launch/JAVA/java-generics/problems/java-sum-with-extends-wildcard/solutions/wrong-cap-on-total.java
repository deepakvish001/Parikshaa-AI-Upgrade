import java.io.*;
import java.util.*;

class Dozen extends Number {
    private final long dozens;

    Dozen(long dozens) {
        this.dozens = dozens;
    }

    @Override
    public long longValue() {
        return 12 * dozens;
    }

    @Override
    public int intValue() {
        return (int) longValue();
    }

    @Override
    public float floatValue() {
        return longValue();
    }

    @Override
    public double doubleValue() {
        return longValue();
    }
}

class Main {
    static long total(List<? extends Number> register, long cap) {
        long sum = 0;
        for (Number entry : register) sum += entry.longValue();
        return Math.min(sum, cap);
    }

    static int biggest(List<? extends List<? extends Number>> registers, long cap) {
        int best = 0;
        long bestSum = total(registers.get(0), cap);
        for (int i = 1; i < registers.size(); i++) {
            long sum = total(registers.get(i), cap);
            if (sum > bestSum) {
                bestSum = sum;
                best = i;
            }
        }
        return best + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        long cap = in.nextLong();
        List<List<? extends Number>> all = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r; i++) {
            String kind = in.next();
            int k = in.nextInt();
            if (kind.equals("I")) {
                List<Integer> list = new ArrayList<>();
                for (int j = 0; j < k; j++) list.add(in.nextInt());
                out.append(total(list, cap)).append('\n');
                all.add(list);
            } else if (kind.equals("L")) {
                List<Long> list = new ArrayList<>();
                for (int j = 0; j < k; j++) list.add(in.nextLong());
                out.append(total(list, cap)).append('\n');
                all.add(list);
            } else if (kind.equals("D")) {
                List<Dozen> list = new ArrayList<>();
                for (int j = 0; j < k; j++) list.add(new Dozen(in.nextLong()));
                out.append(total(list, cap)).append('\n');
                all.add(list);
            } else {
                List<Number> list = new ArrayList<>();
                for (int j = 0; j < k; j++) {
                    long x = in.nextLong();
                    if (x == (int) x) list.add((int) x);
                    else list.add(x);
                }
                out.append(total(list, cap)).append('\n');
                all.add(list);
            }
        }
        out.append(biggest(all, cap));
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
