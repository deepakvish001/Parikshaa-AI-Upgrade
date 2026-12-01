import java.io.*;
import java.util.*;

public class Main {
    // Checklist for 1 night: count the trays, take 1 laddoo from every tray, remove the empty
    // trays, put the taken laddoos (the count from before) on 1 new tray. The state is the tray
    // sizes sorted from big to small, kept as an int[]; its key in the map is a String with 1 char
    // per tray (sizes are at most 3000, so 1 char holds each). k reaches 10^18: k, mu, lam and
    // the index are long.
    static int[] nextNight(int[] trays) {
        int count = trays.length;
        int[] nw = new int[count + 1];
        int len = 0;
        for (int t : trays) if (t > 1) nw[len++] = t - 1;
        nw[len++] = count;
        int[] res = Arrays.copyOf(nw, len);
        Arrays.sort(res);
        for (int i = 0, j = len - 1; i < j; i++, j--) { int x = res[i]; res[i] = res[j]; res[j] = x; }
        return res;
    }

    static String key(int[] state) {
        char[] c = new char[state.length];
        for (int i = 0; i < state.length; i++) c[i] = (char) state[i];
        return new String(c);
    }

    static int[] after(int[] trays, long k) {
        int[] state = sortedDesc(trays);
        HashMap<String, Long> first = new HashMap<>();
        ArrayList<int[]> states = new ArrayList<>();
        while (states.size() <= k && !first.containsKey(key(state))) {
            first.put(key(state), (long) states.size());
            states.add(state);                                             // viz: night
            state = nextNight(state);
        }
        if (k < states.size()) return states.get((int) k);
        long mu = first.get(key(state));
        long lam = states.size() - mu;
        long idx = mu + (k - mu) % lam;                                     // viz: jump
        return states.get((int) idx);
    }

    // The starting trays, sorted from big to small (no night has passed yet).
    static int[] sortedDesc(int[] trays) {
        int[] s = trays.clone();
        Arrays.sort(s);
        for (int i = 0, j = s.length - 1; i < j; i++, j--) { int x = s[i]; s[i] = s[j]; s[j] = x; }
        return s;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = (int) readLong(in);
            long k = readLong(in);
            int[] trays = new int[n];
            for (int i = 0; i < n; i++) trays[i] = (int) readLong(in);
            int[] res = after(trays, k);
            for (int i = 0; i < res.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(res[i]);
            }
            sb.append('\n');
        }
        System.out.print(sb);
    }

    static long readLong(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        long r = 0;
        while (b >= '0' && b <= '9') {
            r = r * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -r : r;
    }
}
