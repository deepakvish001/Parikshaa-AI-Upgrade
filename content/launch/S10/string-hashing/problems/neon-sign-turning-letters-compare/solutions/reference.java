import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 2147483647L;
    static int n;
    static int[] step;
    static long[] power, plain, hashed;

    static void change(int i, int amount) {
        int fresh = ((step[i] + amount) % 26 + 26) % 26;
        long delta = fresh - step[i];
        step[i] = fresh;
        long weighted = delta * power[i];
        for (; i <= n; i += i & -i) {
            plain[i] += delta;
            hashed[i] += weighted;
        }
    }

    static long total(long[] tree, int i) {
        long result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    }

    // events holds {kind, x, y, z}. Return the answers of the kind 2 events.
    static List<Integer> signAnswers(int size, String sign, int[][] events) {
        n = size;
        long base = 1000003 + new Random().nextInt(100000000);
        step = new int[n + 2];
        power = new long[n + 1];
        plain = new long[n + 1];
        hashed = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * base % MOD;
        int before = 0;
        for (int i = 1; i <= n; i++) {
            change(i, sign.charAt(i - 1) - 'a' - before);
            before = sign.charAt(i - 1) - 'a';
        }
        List<Integer> answers = new ArrayList<>();
        for (int[] e : events) {
            int x = e[1], y = e[2], z = e[3];
            if (e[0] == 1) {
                change(x, z);  // viz: event
                if (y < n) change(y + 1, -z);
            } else {
                long first = (total(hashed, x + z - 1) - total(hashed, x)) % MOD;
                long second = (total(hashed, y + z - 1) - total(hashed, y)) % MOD;
                int result = 0;
                if ((first * power[y] - second * power[x]) % MOD == 0)
                    result = (total(plain, x) - total(plain, y)) % 26 == 0 ? 2 : 1;
                answers.add(result);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String sign = in.next();
        int[][] events = new int[q][4];
        for (int[] e : events)
            for (int j = 0; j < 4; j++) e[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : signAnswers(n, sign, events)) out.append(a).append('\n');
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
