import java.io.*;
import java.util.*;

public class Main {
    static int below(int[] places, int from, int to, int value) {
        while (from < to) {
            int mid = (from + to) / 2;
            if (places[mid] < value) from = mid + 1;
            else to = mid;
        }
        return from;
    }
    // Return for every place the place of the boss (places start at 1).
    static int[] bossSeats(int[] years) {
        int n = years.length;
        int[][] table = new int[17][];
        table[0] = years;
        for (int level = 1; (1 << level) <= n; level++) {
            table[level] = new int[n - (1 << level) + 1];
            for (int i = 0; i < table[level].length; i++)
                table[level][i] = Math.max(table[level - 1][i], table[level - 1][i + (1 << (level - 1))]);
        }
        int[] start = new int[100002], places = new int[n];
        for (int v : years) start[v]++;
        for (int v = 1; v <= 100001; v++) start[v] += start[v - 1];
        for (int i = n - 1; i >= 0; i--) places[--start[years[i]]] = i;
        int[] boss = new int[n];
        int[][] groups = new int[n + 2][];
        int size = 0;
        groups[size++] = new int[] {0, n - 1, 0};
        while (size > 0) {
            int[] group = groups[--size];
            int lo = group[0], hi = group[1];
            int level = 31 - Integer.numberOfLeadingZeros(hi - lo + 1);
            int top = Math.max(table[level][lo], table[level][hi - (1 << level) + 1]);
            int first = below(places, start[top], start[top + 1], lo);
            int end = below(places, start[top], start[top + 1], hi + 1);
            int head = places[(first + end - 1) / 2];
            boss[head] = group[2];  // viz: head
            if (head < hi) groups[size++] = new int[] {head + 1, hi, head + 1};
            if (lo < head) groups[size++] = new int[] {lo, head - 1, head + 1};
        }
        return boss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] years = new int[n];
        for (int i = 0; i < n; i++) years[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : bossSeats(years)) out.append(x).append(' ');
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
