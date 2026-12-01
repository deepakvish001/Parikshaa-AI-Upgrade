import java.io.*;
import java.util.*;

public class Main {
    // Wrong: every "c id" lowers the count of active orders, even when that order was already
    // served or already cancelled. Repeated or late cancels make the count too small.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        long[] amount = new long[q + 1];
        byte[] state = new byte[q + 1];
        PriorityQueue<Integer> heap = new PriorityQueue<>((x, y) -> amount[x] != amount[y] ? Long.compare(amount[y], amount[x]) : Integer.compare(x, y));
        int placed = 0, active = 0;
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("a")) {
                int oid = ++placed;
                amount[oid] = Long.parseLong(st.nextToken());
                heap.add(oid);
                active++;
            } else if (op.equals("c")) {
                int oid = Integer.parseInt(st.nextToken());
                state[oid] = 2;
                active--;
            } else if (op.equals("s")) {
                while (!heap.isEmpty() && state[heap.peek()] != 0) heap.poll();
                if (heap.isEmpty()) {
                    out.append("EMPTY\n");
                } else {
                    int oid = heap.poll();
                    state[oid] = 1;
                    active--;
                    out.append(oid).append('\n');
                }
            } else {
                out.append(active).append('\n');
            }
        }
        System.out.print(out);
    }
}
