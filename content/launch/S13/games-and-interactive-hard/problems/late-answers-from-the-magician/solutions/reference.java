import java.io.*;
import java.util.*;

public class Main {
    static int limit, late;
    static long fixed, lowEnd = 1, highEnd;
    static List<Long> asked = new ArrayList<>(), levels = new ArrayList<>();

    // about how many more questions you need if x is in low..high
    static int trouble(long low, long high) {
        int level = 0, lost = 0;
        while (levels.get(level) < high - low + 1) level++;
        while (lost < late) {
            long m = asked.get(asked.size() - late + lost);
            if (low <= m && m < high) break;
            lost++;
        }
        return level + lost;
    }

    static int ask(long m) {
        if (asked.size() == limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        asked.add(m);
        int k = asked.size();
        if (k <= late) return -1;
        long old = asked.get(k - 1 - late);
        boolean yes;
        if (fixed > 0) yes = fixed <= old;
        else if (old < lowEnd || old >= highEnd) yes = old >= highEnd;
        else {
            int a = trouble(lowEnd, old), b = trouble(old + 1, highEnd);
            yes = a > b || (a == b && old - lowEnd + 1 >= highEnd - old);
        }
        if (yes) highEnd = Math.min(highEnd, old);
        else lowEnd = Math.max(lowEnd, old + 1);
        return yes ? 1 : 0;
    }

    // Return x. Call ask(m) at most q times; it answers the question asked d calls earlier.
    static long findNumber(long n, int d, int q) {
        long[] f = new long[500];
        for (int i = 0; i <= d; i++) f[i] = 1;
        int left = d;
        while (f[left] < n) {
            left++;
            f[left] = f[left - 1] + f[left - 1 - d];
        }
        long low = 1;
        while (left > d) {
            long[] starts = new long[left];
            long top = low;
            int calls = 0;
            while (calls < left) {
                int now = left - calls;
                starts[calls] = top;
                long m = n;
                if (now > d) {
                    m = Math.min(n, top + f[now - d - 1] - 1);
                    top += f[now - d - 1];
                }
                int reply = ask(m);
                calls++;  // viz: ask
                if (calls > d && reply == 1) {
                    top = starts[calls - 1 - d];
                    break;
                }
            }
            low = top;
            left -= calls;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        late = in.nextInt();
        limit = in.nextInt();
        fixed = in.nextLong();
        highEnd = n;
        for (int i = 0; i <= late; i++) levels.add(1L);
        while (levels.get(levels.size() - 1) < n)
            levels.add(levels.get(levels.size() - 1) + levels.get(levels.size() - 1 - late));
        long answer = findNumber(n, late, limit);
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n').append(asked.size()).append('\n');
        for (int i = 0; i < asked.size(); i++) out.append(i > 0 ? " " : "").append(asked.get(i));
        System.out.println(out);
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
