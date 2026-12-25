import java.io.*;
import java.util.*;

public class Main {
    static final int BITS = 18;  // a kink is stored as position * 2^18 + weight
    static final long MASK = (1L << BITS) - 1;
    static PriorityQueue<Long> fall = new PriorityQueue<>(), rise = new PriorityQueue<>();
    static long dl = 0, dr = 0;  // real position = dl - stored on the left, dr + stored on the right

    static void addKink(PriorityQueue<Long> heap, long position, long weight) {
        if (weight > 0) heap.add((position << BITS) + weight);
    }

    static void takeOne(PriorityQueue<Long> heap) {
        long code = heap.poll();
        if ((code & MASK) > 1) heap.add(code - 1);
    }

    // The wind pushes the two arms into each other. Return the new least value.
    static long meet(long w, long least) {
        long lv = least, rv = least, ls = 0, rs = 0;
        long lp = dl - (fall.peek() >> BITS), rp = dr + (rise.peek() >> BITS);
        while (true) {
            boolean hasL = !fall.isEmpty(), hasR = !rise.isEmpty();
            long p = hasL ? dl - (fall.peek() >> BITS) : 0;
            long r = hasR ? dr + (rise.peek() >> BITS) : 0;
            long fp = lv + ls * (lp - p), fr = rv + rs * (r - rp);
            boolean close = hasL && hasR && r - p < 2 * w;
            if (hasL && (fp <= rv + rs * (p + 2 * w - rp) || (close && fp <= fr))) {
                ls += fall.poll() & MASK;
                lv = fp;
                lp = p;
            } else if (hasR && (close || fr <= lv + ls * (lp - r + 2 * w))) {
                rs += rise.poll() & MASK;
                rv = fr;
                rp = r;
            } else {
                break;
            }
        }
        long c = Math.floorDiv(lv - rv + ls * (lp + w) + rs * (rp - w), ls + rs);
        long low = lv + ls * (lp + w - c);
        long high = rv + rs * (c + 1 + w - rp);
        long mid = high - low;
        long newL = dl + w, newR = dr - w;
        if (mid >= 0) {
            addKink(fall, newL - c, ls);
            addKink(rise, c - newR, mid);
            addKink(rise, c + 1 - newR, rs - mid);
            return low;
        }
        addKink(fall, newL - c, ls + mid);
        addKink(fall, newL - c - 1, -mid);
        addKink(rise, c + 1 - newR, rs);
        return high;
    }

    // How many of the first `size` positions are smaller than x.
    static int smaller(long[] position, int size, long x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (position[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Return the best sure total for every start.
    static long[] boatCosts(int n, int[] m, int[] d, int[] a, int[] starts) {
        long least = 0;
        for (int i = n - 1; i >= 0; i--) {
            long x = a[i];
            long p = fall.isEmpty() ? x : dl - (fall.peek() >> BITS);
            long r = rise.isEmpty() ? x : dr + (rise.peek() >> BITS);
            if (p > x) {
                least += p - x;
                takeOne(fall);
                addKink(rise, p - dr, 1);
                addKink(fall, dl - x, 2);
            } else if (r < x) {
                least += x - r;
                takeOne(rise);
                addKink(fall, dl - r, 1);
                addKink(rise, x - dr, 2);
            } else {
                addKink(fall, dl - x, 1);
                addKink(rise, x - dr, 1);
            }
            long gap = dr + (rise.peek() >> BITS) - (dl - (fall.peek() >> BITS));
            if (gap < 2L * d[i]) least = meet(d[i], least);
            dl += d[i] - m[i];
            dr += m[i] - d[i];  // viz: day
        }
        int ln = fall.size(), rn = rise.size();
        long[] lpos = new long[ln], lw = new long[ln + 1], lt = new long[ln + 1];
        long[] rpos = new long[rn], rw = new long[rn + 1], rt = new long[rn + 1];
        for (int i = 0; i < ln; i++) {
            long code = fall.poll(), p = dl - (code >> BITS), weight = code & MASK;
            lpos[i] = -p;
            lw[i + 1] = lw[i] + weight;
            lt[i + 1] = lt[i] + weight * p;
        }
        for (int i = 0; i < rn; i++) {
            long code = rise.poll(), p = dr + (code >> BITS), weight = code & MASK;
            rpos[i] = p;
            rw[i + 1] = rw[i] + weight;
            rt[i + 1] = rt[i] + weight * p;
        }
        long[] answer = new long[starts.length];
        for (int k = 0; k < starts.length; k++) {
            long s = starts[k];
            int i = smaller(lpos, ln, -s), j = smaller(rpos, rn, s);
            answer[k] = least + lt[i] - lw[i] * s + rw[j] * s - rt[j];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] m = new int[n], d = new int[n], a = new int[n], starts = new int[q];
        for (int i = 0; i < n; i++) {
            m[i] = in.nextInt();
            d[i] = in.nextInt();
            a[i] = in.nextInt();
        }
        for (int j = 0; j < q; j++) starts[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : boatCosts(n, m, d, a, starts)) out.append(x).append('\n');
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
