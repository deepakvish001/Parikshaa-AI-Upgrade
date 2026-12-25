import java.io.*;
import java.util.*;

public class Main {
    static class Cloakroom {
        private final int size;
        private int uses = 0;
        private final HashMap<Integer, int[]> shelf = new HashMap<>(); // {end, use, bag, d}
        private final PriorityQueue<int[]> order = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));

        private boolean fresh() {
            while (!order.isEmpty()) {
                int[] found = shelf.get(order.peek()[2]);
                if (found != null && found[1] == order.peek()[1]) return true;
                order.poll();
            }
            return false;
        }

        private void clean(int t) {
            while (fresh() && order.peek()[0] <= t) {
                shelf.remove(order.peek()[2]);  // viz: gone
                order.poll();
            }
        }

        private void store(int t, int token, int bag, int d) {
            ++uses;
            shelf.put(token, new int[] {t + d, uses, bag, d});  // viz: store
            order.add(new int[] {t + d, uses, token});
        }

        Cloakroom(int capacity) {
            size = capacity;
        }

        String put(int t, int token, int bag, int d) {
            clean(t);
            String answer = "OK";
            if (!shelf.containsKey(token) && shelf.size() == size) {
                fresh();
                int victim = order.peek()[2];
                shelf.remove(victim);  // viz: out
                answer = "OUT " + victim;
            }
            store(t, token, bag, d);
            return answer;
        }

        String get(int t, int token) {
            clean(t);
            int[] b = shelf.get(token);
            if (b == null) return "NONE";
            store(t, token, b[2], b[3]);
            return String.valueOf(b[2]);
        }

        String take(int t, int token) {
            clean(t);
            int[] b = shelf.remove(token);
            return b == null ? "NONE" : String.valueOf(b[2]);
        }

        int count(int t) {
            clean(t);
            return shelf.size();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt();
        int q = in.nextInt();
        Cloakroom room = new Cloakroom(size);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int t = in.nextInt();
            if (op.equals("COUNT")) {
                out.append(room.count(t)).append('\n');
                continue;
            }
            int token = in.nextInt();
            if (op.equals("PUT")) {
                int bag = in.nextInt();
                int d = in.nextInt();
                out.append(room.put(t, token, bag, d)).append('\n');
            } else if (op.equals("GET")) {
                out.append(room.get(t, token)).append('\n');
            } else {
                out.append(room.take(t, token)).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
