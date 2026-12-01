import java.io.*;
import java.util.*;

public class Main {
    // The running median with two heaps.
    // low: max-heap with the smaller half (it may hold 1 more); high: min-heap with the bigger half.
    static class Median {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();

        void add(int x) {
            if (low.isEmpty() || x <= low.peek()) low.offer(x); else high.offer(x);
            if (low.size() > high.size() + 1) high.offer(low.poll());
            else if (high.size() > low.size()) low.offer(high.poll());
        }

        // The median as text: "7" or "7.5". Two values near 10^9 add up past int.
        String get() {
            if (low.size() > high.size()) return String.valueOf(low.peek());
            long s = (long) low.peek() + high.peek();
            return (s / 2) + (s % 2 != 0 ? ".5" : "");
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        Median m = new Median();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            st.nextToken();
            m.add((int) st.nval);
            out.append(m.get()).append("\n");
        }
        System.out.print(out);
    }
}
