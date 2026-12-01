import java.util.*;

public class Main {
    // Worked example 3: the median after every new value, with two heaps.
    // low  = max-heap with the smaller half; it may hold 1 more than high.
    // high = min-heap with the bigger half.
    static class Median {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();
        void add(int x) {
            if (low.isEmpty() || x <= low.peek()) low.offer(x); else high.offer(x);
            if (low.size() > high.size() + 1) high.offer(low.poll());
            else if (high.size() > low.size()) low.offer(high.poll());
        }
        String get() {  // values are >= 0 here
            if (low.size() > high.size()) return String.valueOf(low.peek());
            long s = (long) low.peek() + high.peek();  // long: the sum can pass 2^31 - 1
            return (s / 2) + (s % 2 != 0 ? ".5" : "");
        }
    }

    public static void main(String[] args) {
        int[] stream = {12, 4, 30, 8, 8, 25, 3, 17, 21};
        Median m = new Median();
        StringBuilder out = new StringBuilder();
        for (int x : stream) {
            m.add(x);
            out.append("add ").append(x).append(": sizes ").append(m.low.size()).append("+").append(m.high.size())
               .append(", median ").append(m.get()).append("\n");
        }
        // Check against a sorted list on 2000 values, some of them close to 10^9.
        Median big = new Median();
        ArrayList<Long> sorted = new ArrayList<>();
        long x = 99;
        int bad = 0;
        for (int i = 0; i < 2000; i++) {
            x = (x * 1103515245L + 12345) % 2147483648L;
            int v = (i % 2 == 1 ? 1000000000 - (int) (x % 1000) : (int) (x % 1000000000));
            big.add(v);
            int pos = 0;
            while (pos < sorted.size() && sorted.get(pos) <= v) pos++;
            sorted.add(pos, (long) v);
            int n = sorted.size();
            long s = (n % 2 == 1) ? 2 * sorted.get(n / 2) : sorted.get(n / 2 - 1) + sorted.get(n / 2);
            String want = (s / 2) + (s % 2 != 0 ? ".5" : "");
            if (!big.get().equals(want)) bad++;
        }
        out.append("2000 medians checked against a sorted list, wrong: ").append(bad).append("\n");
        out.append("last median: ").append(big.get()).append("\n");
        System.out.print(out);
    }
}
