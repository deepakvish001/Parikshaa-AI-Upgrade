import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the money in hand is an int. A few stalls with profits near 10^9 push it past
    // 2147483647; it wraps to a negative number and no further stall can be started.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int k = (int) st.nval;
        st.nextToken(); int w = (int) st.nval;
        int[] c = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); c[i] = (int) st.nval; }
        for (int i = 0; i < n; i++) { st.nextToken(); p[i] = (int) st.nval; }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(c[x], c[y]));
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        int ptr = 0;
        for (int r = 0; r < k; r++) {
            while (ptr < n && c[order[ptr]] <= w) heap.add(p[order[ptr++]]);
            if (heap.isEmpty()) break;
            w += heap.poll();
        }
        System.out.println(w);
    }
}
