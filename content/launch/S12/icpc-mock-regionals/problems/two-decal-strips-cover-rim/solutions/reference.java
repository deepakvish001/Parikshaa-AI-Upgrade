import java.io.*;
import java.util.*;

public class Main {
    static final long MD = (1L << 61) - 1, BASE = 131542;

    static long mulmod(long a, long b) {
        long high = Math.multiplyHigh(a, b), low = a * b;
        long x = (low & MD) + ((low >>> 61) | (high << 3));
        return x >= MD ? x - MD : x;
    }

    // Return the number of ordered pairs of different strips that work.
    static long countPairs(String ring, String[] strips) {
        int size = ring.length();
        int[] fail = new int[size];
        for (int i = 1, k = 0; i < size; i++) {
            while (k > 0 && ring.charAt(i) != ring.charAt(k)) k = fail[k - 1];
            if (ring.charAt(i) == ring.charAt(k)) k++;
            fail[i] = k;
        }
        int period = size - fail[size - 1];
        if (size % period != 0) period = size;
        HashMap<String, Long> found = new HashMap<>();
        TreeSet<Integer> lengths = new TreeSet<>();
        for (String word : strips) {
            long h = 0;
            for (int i = 0; i < word.length(); i++) h = (mulmod(h, BASE) + word.charAt(i)) % MD;
            found.merge(word.length() + ":" + h, 1L, Long::sum);
            lengths.add(word.length());
        }
        ArrayList<Integer> useful = new ArrayList<>();
        for (int l : lengths)
            if (lengths.contains(size - l)) useful.add(l);
        long[] prefix = new long[2 * size + 1], power = new long[2 * size + 1];
        power[0] = 1;
        for (int i = 0; i < 2 * size; i++) {
            prefix[i + 1] = (mulmod(prefix[i], BASE) + ring.charAt(i % size)) % MD;
            power[i + 1] = mulmod(power[i], BASE);
        }
        long total = 0;
        for (int turn = 0; turn < period; turn++) {
            for (int l : useful) {
                long left = (prefix[turn + l] + MD - mulmod(prefix[turn], power[l])) % MD;
                long right = (prefix[turn + size] + MD - mulmod(prefix[turn + l], power[size - l])) % MD;
                long a = found.getOrDefault(l + ":" + left, 0L);
                total += a * found.getOrDefault((size - l) + ":" + right, 0L);  // viz: cut
                if (l == size - l && left == right) total -= a;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String ring = in.next();
        String[] strips = new String[in.nextInt()];
        for (int i = 0; i < strips.length; i++) strips[i] = in.next();
        System.out.println(countPairs(ring, strips));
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
