import java.io.*;
import java.util.*;

public class Main {
    // Indexes of the two cheapest entries with different keys, among entries whose other feature is not banned.
    static int[] twoBest(long[] total, int[] ids, int size, int[] key, int[] skip, int banned) {
        int first = -1, second = -1;
        for (int j = 0; j < size; j++) {
            if (skip[ids[j]] == banned) continue;
            if (first < 0 || total[j] < total[first]) {
                if (first >= 0 && key[ids[j]] != key[ids[first]]) second = first;
                first = j;
            } else if (key[ids[j]] != key[ids[first]] && (second < 0 || total[j] < total[second])) {
                second = j;
            }
        }
        return new int[] {first, second};
    }

    // The offers of station i follow those of station i-1 in colour, maker and cost. Return the smallest total or -1.
    static long cheapestLine(int n, int[] count, int[] colour, int[] maker, int[] cost) {
        int all = colour.length;
        long[] total = new long[all];
        long[] next = new long[all];
        int[] ids = new int[all];
        int[] nextIds = new int[all];
        int size = 0, at = 0;
        for (int station = 0; station < n; station++) {
            int top = -1;
            int[] otherColour = null, otherMaker = null;
            if (station > 0 && size > 0) {
                top = 0;
                for (int j = 1; j < size; j++)
                    if (total[j] < total[top]) top = j;
                otherColour = twoBest(total, ids, size, maker, colour, colour[ids[top]]);
                otherMaker = twoBest(total, ids, size, colour, maker, maker[ids[top]]);
            }
            int made = 0;
            for (int i = at; i < at + count[station]; i++) {
                int c = colour[i], m = maker[i];
                if (station == 0) {
                    next[made] = cost[i];
                    nextIds[made++] = i;
                    continue;
                }
                if (size == 0) continue;
                long found = -1;
                if (c != colour[ids[top]] && m != maker[ids[top]]) {
                    found = total[top];
                } else if (c == colour[ids[top]]) {
                    for (int j : otherColour)
                        if (j >= 0 && maker[ids[j]] != m) {
                            found = total[j];
                            break;
                        }
                } else {
                    for (int j : otherMaker)
                        if (j >= 0 && colour[ids[j]] != c) {
                            found = total[j];
                            break;
                        }
                }
                if (found >= 0) {
                    next[made] = found + cost[i];  // viz: offer
                    nextIds[made++] = i;
                }
            }
            at += count[station];
            long[] t = total;
            total = next;
            next = t;
            int[] u = ids;
            ids = nextIds;
            nextIds = u;
            size = made;
        }
        long answer = -1;
        for (int j = 0; j < size; j++)
            if (answer < 0 || total[j] < answer) answer = total[j];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] count = new int[n];
        int[] colour = new int[40000];
        int[] maker = new int[40000];
        int[] cost = new int[40000];
        int used = 0;
        for (int s = 0; s < n; s++) {
            count[s] = in.nextInt();
            for (int i = 0; i < count[s]; i++, used++) {
                colour[used] = in.nextInt();
                maker[used] = in.nextInt();
                cost[used] = in.nextInt();
            }
        }
        System.out.println(cheapestLine(n, count, Arrays.copyOf(colour, used), Arrays.copyOf(maker, used), Arrays.copyOf(cost, used)));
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
