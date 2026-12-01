import java.util.*;

public class Main {
    // The dry run: the running median of 6 2 9 4 4 11 1 7 with two heaps.
    // low is shown top first (largest first), high top first (smallest first).
    static String show(PriorityQueue<Integer> pq) {
        PriorityQueue<Integer> c = new PriorityQueue<>(pq.comparator());  // a copy with the same order
        c.addAll(pq);
        StringBuilder s = new StringBuilder();
        while (!c.isEmpty()) { if (s.length() > 0) s.append(" "); s.append(c.poll()); }
        return "[" + s + "]";
    }

    public static void main(String[] args) {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();
        int[] stream = {6, 2, 9, 4, 4, 11, 1, 7};
        StringBuilder out = new StringBuilder("stream: 6 2 9 4 4 11 1 7\n");
        for (int x : stream) {
            StringBuilder line = new StringBuilder("add " + x + ":");
            if (low.isEmpty() || x <= low.peek()) { low.offer(x); line.append(" into low"); }
            else { high.offer(x); line.append(" into high"); }
            if (low.size() > high.size() + 1) {
                line.append(", move ").append(low.peek()).append(" to high");
                high.offer(low.poll());
            } else if (high.size() > low.size()) {
                line.append(", move ").append(high.peek()).append(" to low");
                low.offer(high.poll());
            }
            String med;
            if (low.size() > high.size()) med = String.valueOf(low.peek());
            else {
                long s = (long) low.peek() + high.peek();
                med = (s / 2) + (s % 2 != 0 ? ".5" : "");
            }
            out.append(line).append("; low ").append(show(low)).append(" high ").append(show(high))
               .append(" -> median ").append(med).append("\n");
        }
        System.out.print(out);
    }
}
