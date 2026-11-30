import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // Bug: the comparator subtracts. For t = 2 * 10^9 and t = -2 * 10^9 the difference is
        // 4 * 10^9, which wraps around in int to -294967296, so the late parcel looks earlier and
        // the heap order breaks.
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        boolean[] waiting = new boolean[1000001];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("add")) {
                int id = Integer.parseInt(st.nextToken()), t = Integer.parseInt(st.nextToken());
                heap.add(new int[] {t, id});
                waiting[id] = true;
            } else if (op.equals("cancel")) {
                waiting[Integer.parseInt(st.nextToken())] = false;
            } else {
                while (!heap.isEmpty() && !waiting[heap.peek()[1]]) heap.poll();
                if (!heap.isEmpty()) {
                    int id = heap.poll()[1];
                    waiting[id] = false;
                    out.append(id).append('\n');
                } else {
                    out.append("IDLE\n");
                }
            }
        }
        System.out.print(out);
    }
}
