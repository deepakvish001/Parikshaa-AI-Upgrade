import java.io.*;
import java.util.*;

public class Main {
    // The running median with two heaps.
    // low: max-heap with the smaller half (it may hold 1 more); high: min-heap with the bigger half.
    static class Median {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();

        void add(int x) {
            // TODO: put x in the right heap, then fix the sizes
        }

        // The median as text: "7" or "7.5". Two values near 10^9 add up past int.
        String get() {
            // TODO: your code here
            return "0";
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
