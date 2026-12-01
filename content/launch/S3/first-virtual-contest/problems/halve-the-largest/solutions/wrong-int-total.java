import java.io.*;
import java.util.*;

public class Main {
    // Bug: the heap is right, but the total is an int. 10^5 prices near 10^9 add up to about 10^14,
    // far above 2147483647, and Java wraps around without any error.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int k = (int) st.nval;
            PriorityQueue<Integer> pq = new PriorityQueue<>(Math.max(1, n), Collections.reverseOrder());
            for (int i = 0; i < n; i++) {
                st.nextToken();
                pq.add((int) st.nval);
            }
            for (int j = 0; j < k; j++) pq.add(pq.poll() / 2);
            int total = 0;
            for (int v : pq) total += v;
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
