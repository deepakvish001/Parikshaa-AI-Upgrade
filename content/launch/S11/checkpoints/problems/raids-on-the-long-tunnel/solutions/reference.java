import java.io.*;
import java.util.*;

public class Main {
    static class Block {
        long a, b, size;  // left = a + now, right = b - now, unless that side is a wall
        int born, speed;
        boolean wallLeft, wallRight;
    }

    // Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
    static long[] hidingPlaces(int w, int[] t, int[] l, int[] r) {
        final long wallKey = -10000000000L;
        TreeMap<Long, Block> blocks = new TreeMap<>();
        PriorityQueue<long[]> dying = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        long base = 0, rate = 0;
        long[] answer = new long[t.length];
        for (int i = 0; i < t.length; i++) {
            long now = t[i], lo = l[i], hi = r[i];
            while (!dying.isEmpty() && dying.peek()[0] <= now) {
                long[] top = dying.poll();
                Block gone = blocks.get(top[1]);
                if (gone == null || gone.born != top[2]) continue;
                base -= gone.size;
                rate -= gone.speed;
                blocks.remove(top[1]);
            }
            Long key = blocks.ceilingKey(lo - 1 - now);
            Long before = blocks.lowerKey(lo - 1 - now);
            if (before != null) {
                Block prev = blocks.get(before);
                long right = prev.wallRight ? w : prev.b - now;
                if (right >= lo - 1) key = before;
            }
            while (key != null) {
                Block old = blocks.get(key);
                long left = old.wallLeft ? 1 : old.a + now;
                if (left > r[i] + 1L) break;
                long right = old.wallRight ? w : old.b - now;
                lo = Math.min(lo, left);
                hi = Math.max(hi, right);
                base -= old.size;
                rate -= old.speed;
                blocks.remove(key);
                key = blocks.higherKey(key);  // viz: merge
            }
            Block made = new Block();
            made.wallLeft = lo == 1;
            made.wallRight = hi == w;
            made.a = lo - now;
            made.b = hi + now;
            made.born = i;
            made.size = (made.wallRight ? w : made.b) - (made.wallLeft ? 1 : made.a) + 1;
            made.speed = (made.wallLeft ? 0 : 1) + (made.wallRight ? 0 : 1);
            long name = made.wallLeft ? wallKey : made.a;
            blocks.put(name, made);
            base += made.size;
            rate += made.speed;
            if (!made.wallLeft && !made.wallRight) dying.add(new long[] {(made.b - made.a) / 2 + 1, name, i});
            else if (!made.wallLeft) dying.add(new long[] {w - made.a + 1, name, i});
            else if (!made.wallRight) dying.add(new long[] {made.b, name, i});
            answer[i] = w - (base - rate * now);  // viz: count
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt(), q = in.nextInt();
        int[] t = new int[q], l = new int[q], r = new int[q];
        for (int i = 0; i < q; i++) {
            t[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : hidingPlaces(w, t, l, r)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
