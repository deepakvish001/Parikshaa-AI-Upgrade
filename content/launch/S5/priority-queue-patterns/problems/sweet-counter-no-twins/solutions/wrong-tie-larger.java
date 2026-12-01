import java.io.*;
import java.util.*;

public class Main {
    // Wrong: on equal plates left it prefers the LARGER kind number. The row is still a good
    // row, but it is not the one the caterer's rule makes.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        int[] left = new int[n];
        int total = 0;
        for (int k = 0; k < n; k++) { st.nextToken(); left[k] = (int) st.nval; total += left[k]; }
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> left[x] != left[y] ? Integer.compare(left[y], left[x]) : Integer.compare(y, x));
        for (int k = 0; k < n; k++) heap.add(k);
        StringBuilder out = new StringBuilder();
        int prev = -1, placed = 0;
        while (!heap.isEmpty()) {
            int k = heap.poll();
            if (k == prev) {
                if (heap.isEmpty()) { System.out.println(-1); return; }
                int second = heap.poll();
                heap.add(k);
                k = second;
            }
            if (placed++ > 0) out.append(' ');
            out.append(k + 1);
            left[k]--;
            if (left[k] > 0) heap.add(k);
            prev = k;
        }
        System.out.println(out);
    }
}
