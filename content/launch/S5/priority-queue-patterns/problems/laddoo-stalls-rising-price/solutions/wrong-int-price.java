import java.io.*;
import java.util.*;

public class Main {
    // Wrong: prices and the total are ints. The total of many laddoos at up to 10^9 each
    // passes 2147483647 and wraps round.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int k = (int) st.nval;
        int[] a = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        for (int i = 0; i < n; i++) { st.nextToken(); d[i] = (int) st.nval; }
        PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]));
        for (int i = 0; i < n; i++) heap.add(new int[] {a[i], i});
        int total = 0;
        for (int step = 0; step < k; step++) {
            int[] top = heap.poll();
            total += top[0];
            heap.add(new int[] {top[0] + d[top[1]], top[1]});
        }
        System.out.println(total);
    }
}
