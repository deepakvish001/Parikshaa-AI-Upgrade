import java.io.*;
import java.util.*;

public class Main {
    static class Desk {
        java.util.HashMap<Long, long[]> live = new java.util.HashMap<>();
        java.util.PriorityQueue<long[]> heap = new java.util.PriorityQueue<>(
                (x, y) -> x[0] != y[0] ? Long.compare(y[0], x[0]) : Long.compare(x[1], y[1]));
        java.util.HashMap<Long, java.util.ArrayList<long[]>> mine = new java.util.HashMap<>();

        String run(String kind, long a, long b, long c, int stamp) {
            if (kind.equals("ADD")) {
                if (live.containsKey(a)) return "DUPLICATE";
                live.put(a, new long[] {b, c, stamp, stamp});
                mine.computeIfAbsent(b, k -> new java.util.ArrayList<>()).add(new long[] {a, stamp});
                heap.add(new long[] {c, stamp, a});  // viz: push
                return "OK";
            }
            if (kind.equals("CANCEL")) return live.remove(a) != null ? "OK" : "MISSING";
            if (kind.equals("BOOST")) {
                long[] item = live.get(a);
                if (item == null) return "MISSING";
                item[1] += b;
                item[2] = stamp;
                heap.add(new long[] {item[1], stamp, a});  // viz: boost
                return Long.toString(item[1]);
            }
            if (kind.equals("SERVE")) {
                while (!heap.isEmpty()) {
                    long[] top = heap.poll();  // viz: pop
                    long[] item = live.get(top[2]);
                    if (item != null && item[2] == top[1]) {
                        live.remove(top[2]);
                        return Long.toString(top[2]);
                    }
                }
                return "EMPTY";
            }
            int removed = 0;
            java.util.ArrayList<long[]> list = mine.remove(a);
            if (list != null)
                for (long[] entry : list) {
                    long[] item = live.get(entry[0]);
                    if (item != null && item[3] == entry[1]) {
                        live.remove(entry[0]);
                        removed++;
                    }
                }
            return Integer.toString(removed);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Desk desk = new Desk();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= q; i++) {
            String kind = in.next();
            long a = 0, b = 0, c = 0;
            if (kind.equals("ADD")) {
                a = in.nextLong();
                b = in.nextLong();
                c = in.nextLong();
            } else if (kind.equals("BOOST")) {
                a = in.nextLong();
                b = in.nextLong();
            } else if (!kind.equals("SERVE")) {
                a = in.nextLong();
            }
            out.append(desk.run(kind, a, b, c, i)).append('\n');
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
