import java.io.*;
import java.util.*;

public class Main {
    // Rule i: job from[i] before job to[i]. Fill found; return how many, or -1 if there is no order.
    static int certainJobs(int n, int[] from, int[] to, int[] found) {
        int m = from.length;
        int[] head = new int[n + 1], next = new int[m], waiting = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
            waiting[to[i]]++;
        }
        int[] order = new int[n], place = new int[n + 1];
        int size = 0;
        for (int job = 1; job <= n; job++)
            if (waiting[job] == 0) order[size++] = job;
        for (int i = 0; i < size; i++)
            for (int e = head[order[i]]; e >= 0; e = next[e])
                if (--waiting[to[e]] == 0) order[size++] = to[e];
        if (size < n) return -1;
        for (int i = 0; i < n; i++) place[order[i]] = i;
        int[] last = new int[n], first = new int[n], low = new int[n + 1];
        Arrays.fill(last, -1);
        Arrays.fill(first, n);
        for (int e = 0; e < m; e++) {
            int i = place[from[e]], j = place[to[e]];
            last[j] = Math.max(last[j], i);
            first[i] = Math.min(first[i], j);
        }
        low[n] = n;
        for (int i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], last[i]);
        int reach = -1, count = 0;
        for (int i = 0; i < n; i++) {
            if (reach <= i && low[i + 1] >= i) found[count++] = order[i];  // viz: day
            reach = Math.max(reach, first[i]);
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        int[] found = new int[n];
        int count = certainJobs(n, from, to, found);
        System.out.println(count);
        if (count > 0) {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < count; i++) out.append(found[i]).append(i + 1 < count ? " " : "");
            System.out.println(out);
        }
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
