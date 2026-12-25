import java.io.*;
import java.util.*;

public class Main {
    static class StallLane {
        private final TreeMap<Integer, String> stalls = new TreeMap<>();

        void open(int pos, String name) {
            stalls.put(pos, name);
        }

        void close(int pos) {
            stalls.remove(pos);
        }

        String find(int x, int r) {
            Map.Entry<Integer, String> left = stalls.floorEntry(x);
            Map.Entry<Integer, String> right = stalls.ceilingEntry(x);
            Map.Entry<Integer, String> best = left;
            if (best == null || (right != null && right.getKey() - x <= x - best.getKey())) best = right;
            if (best == null || Math.abs(best.getKey() - x) > r) return "none";
            return best.getValue();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StallLane lane = new StallLane();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("open")) {
                int pos = in.nextInt();
                lane.open(pos, in.next());
            } else if (op.equals("close")) {
                lane.close(in.nextInt());
            } else {
                int x = in.nextInt();
                int r = in.nextInt();
                out.append(lane.find(x, r)).append('\n');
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
