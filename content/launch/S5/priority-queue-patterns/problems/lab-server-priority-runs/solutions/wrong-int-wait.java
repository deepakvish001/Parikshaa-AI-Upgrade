import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total waiting time is an int. When many jobs arrive together and each one
    // waits for all the jobs before it, the total passes 2147483647 and wraps round.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        int[] a = new int[n], d = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken(); a[i] = (int) st.nval;
            st.nextToken(); d[i] = (int) st.nval;
            st.nextToken(); p[i] = (int) st.nval;
        }
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> a[x] != a[y] ? Integer.compare(a[x], a[y]) : Integer.compare(x, y));
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> {
            if (p[x] != p[y]) return Integer.compare(p[y], p[x]);
            if (a[x] != a[y]) return Integer.compare(a[x], a[y]);
            return Integer.compare(x, y);
        });
        int t = 0, ptr = 0, cnt = 0;
        int wait = 0;
        StringBuilder out = new StringBuilder();
        while (cnt < n) {
            if (heap.isEmpty() && a[order[ptr]] > t) t = a[order[ptr]];
            while (ptr < n && a[order[ptr]] <= t) heap.add(order[ptr++]);
            int i = heap.poll();
            wait += t - a[i];
            t += d[i];
            if (cnt++ > 0) out.append(' ');
            out.append(i + 1);
        }
        out.append('\n').append(wait).append('\n');
        System.out.print(out);
    }
}
