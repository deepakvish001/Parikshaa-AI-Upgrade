import java.io.*;
import java.util.*;

public class Main {
    static int size, high, found;
    static long[] now, past, diff;

    static void change(int i, long d, int day) {
        diff[i] += d;
        for (; i <= size; i += i & -i) {
            now[i] += d;
            past[i] += d * day;
        }
    }

    // sets found to the last recruit with courage of at least limit, returns that courage
    static long lastAtLeast(long limit, int day) {
        long have = 0;
        found = 0;
        for (int jump = high; jump > 0; jump /= 2) {
            int p = found + jump;
            if (p <= day && have + now[p] >= limit) {
                found = p;
                have += now[p];
            }
        }
        return have;
    }

    static long wages(int i, int day) {
        long value = 0, old = 0;
        for (; i > 0; i -= i & -i) {
            value += now[i];
            old += past[i];
        }
        return value * (day + 1) - old;
    }

    // aim and step are 0-indexed; question j is about the days l[j] to r[j], from 1. Return the answers.
    static long[] totalWages(int[] aim, int[] step, int[] l, int[] r) {
        int n = aim.length, q = l.length;
        size = n + 1;
        high = Integer.highestOneBit(size);
        now = new long[size + 1];
        past = new long[size + 1];
        diff = new long[n + 3];
        int[] link = new int[n + 3], head = new int[n + 1], more = new int[q];
        for (int i = 0; i < n + 3; i++) link[i] = i;
        Arrays.fill(head, -1);
        for (int j = 0; j < q; j++) {
            more[j] = head[r[j]];
            head[r[j]] = j;
        }
        long[] answer = new long[q];
        for (int day = 1; day <= n; day++) {
            long a = aim[day - 1], s = step[day - 1];
            long have = lastAtLeast(a + s + 1, day);
            int front = found, middle = day;
            long next = 0;
            if (a - s > 0) {
                long seen = lastAtLeast(a - s, day);
                middle = found;
                if (middle < day) next = seen + diff[middle + 1];
            }
            if (front > 0) {
                change(1, -s, day);
                have -= s;
            }
            if (middle > front) {
                change(front + 1, a - have - diff[front + 1], day);
                int i = front + 2;
                while (true) {
                    while (link[i] != i) {
                        link[i] = link[link[i]];
                        i = link[i];
                    }
                    if (i > middle) break;
                    if (diff[i] != 0) change(i, -diff[i], day);
                    link[i] = i + 1;
                }
                if (middle < day) {
                    change(middle + 1, next + s - a - diff[middle + 1], day);
                    change(day + 1, -s, day);
                } else {
                    change(day + 1, -a, day);
                }
            } else {
                change(front + 1, front > 0 ? 2 * s : s, day);
                change(day + 1, -s, day);
            }
            for (int j = head[day]; j >= 0; j = more[j]) {
                answer[j] = wages(l[j], day);  // viz: leave
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] aim = new int[n], step = new int[n], l = new int[q], r = new int[q];
        for (int i = 0; i < n; i++) aim[i] = in.nextInt();
        for (int i = 0; i < n; i++) step[i] = in.nextInt();
        for (int j = 0; j < q; j++) {
            l[j] = in.nextInt();
            r[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : totalWages(aim, step, l, r)) out.append(x).append('\n');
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
