import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static boolean fits(int[] name, int p) {
        for (int i = 0; i + p < name.length; i++) {
            if (name[i] != name[i + p]) return false;
        }
        return true;
    }

    static long rareWindows(int n, int m, long k) {
        // places with the same number must hold the same kind
        int[] start = new int[m];
        for (int i = 0; i < m; i++) start[i] = i;
        HashMap<Integer, int[]> names = new HashMap<>();  // set of shifts as a bit mask
        names.put(0, start);
        ArrayList<Integer> found = new ArrayList<>();
        found.add(0);
        for (int at = 0; at < found.size(); at++) {
            int[] name = names.get(found.get(at));
            for (int p = 1; p < m; p++) {
                if (fits(name, p)) continue;
                int[] more = name.clone();
                for (int i = 0; i + p < m; i++) {
                    int a = Math.min(more[i], more[i + p]), b = Math.max(more[i], more[i + p]);
                    if (a == b) continue;
                    for (int j = 0; j < m; j++) {
                        if (more[j] == b) more[j] = a;
                    }
                }
                int bits = 0;
                for (int q = 1; q < m; q++) {
                    if (fits(more, q)) bits |= 1 << q;
                }
                if (!names.containsKey(bits)) {
                    names.put(bits, more);
                    found.add(bits);
                }
            }
        }

        // patterns whose shifts are exactly this set: take away the larger sets
        found.sort((x, y) -> Integer.bitCount(y) - Integer.bitCount(x));
        int groups = found.size();
        long[] patterns = new long[groups];
        for (int g = 0; g < groups; g++) {
            int bits = found.get(g);
            int[] name = names.get(bits);
            long amount = 1;
            for (int i = 0; i < m; i++) {
                if (name[i] == i) amount = amount * k % MOD;
            }
            for (int h = 0; h < g; h++) {
                if ((found.get(h) & bits) == bits) amount = (amount + MOD - patterns[h]) % MOD;
            }
            patterns[g] = amount;
        }

        int last = n - m;
        long answer = 0;
        for (int g = 0; g < groups; g++) {
            int bits = found.get(g), many = 0;
            int[] shifts = new int[m];
            for (int p = 1; p < m; p++) {
                if ((bits >> p & 1) == 1 && 2 * p <= m) shifts[many++] = p;
            }
            // before[i]: rows of i jars after which the pattern can stand without having appeared
            long[] before = new long[last + 1];
            long carried = 0;  // before[i-1] and the terms of its shifts
            for (int i = 0; i <= last; i++) {
                long back = 0;
                for (int s = 0; s < many && shifts[s] <= i; s++) back += before[i - shifts[s]];
                back %= MOD;
                long value = k * carried % MOD + MOD - back;
                if (i == 0) value++;
                if (i >= m) value += MOD - before[i - m];
                before[i] = value % MOD;
                carried = (before[i] + back) % MOD;
            }
            long once = 0;
            for (int i = 0; i <= last; i++) once = (once + before[i] * before[last - i]) % MOD;
            answer = (answer + patterns[g] * once) % MOD;  // viz: group
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long k = in.nextLong();
        System.out.println(rareWindows(n, m, k));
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
