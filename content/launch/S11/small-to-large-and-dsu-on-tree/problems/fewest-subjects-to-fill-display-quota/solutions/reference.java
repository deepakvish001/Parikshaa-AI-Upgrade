import java.io.*;
import java.util.*;

public class Main {
    static void change(int[] groups, int[] books, int n, int frequency, int sign) {
        for (int i = n + 1 - frequency; i <= n; i += i & -i) {
            groups[i] += sign;
            books[i] += sign * frequency;
        }
    }
    static int[] minSubjects(int n, int[] parent, int[] subject, int[] quota) {
        int[] size = new int[n + 1], heavy = new int[n + 1], start = new int[n + 1], freeAt = new int[n + 1], order = new int[n];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) {
            int p = parent[v];
            size[p] += size[v];
            if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        }
        for (int v = 1; v <= n; v++) {
            int p = parent[v];
            if (v > 1) {
                if (heavy[p] == v) start[v] = start[p] + 1;
                else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
            }
            freeAt[v] = start[v] + 1 + (heavy[v] != 0 ? size[heavy[v]] : 0);
            order[start[v]] = v;
        }
        int[] cnt = new int[n + 1], groups = new int[n + 1], books = new int[n + 1];
        int top = Integer.highestOneBit(n);
        int[] answer = new int[n];
        Arrays.fill(answer, -1);
        for (int first = n - 1; first >= 0; first--) {
            int head = order[first];
            if (head > 1 && heavy[parent[head]] == head) continue;
            int last = first;
            while (heavy[order[last]] != 0) last++;
            for (int at = last; at >= first; at--) {
                int v = order[at];
                int k = at + 1 + (heavy[v] != 0 ? size[heavy[v]] : 0);
                for (int x = v; x != 0; x = k < at + size[v] ? order[k++] : 0) {
                    int s = subject[x];
                    if (cnt[s] != 0) change(groups, books, n, cnt[s], -1);
                    change(groups, books, n, ++cnt[s], 1);
                }
                if (quota[v] <= size[v]) {
                    int need = quota[v], place = 0, got = 0, picked = 0;
                    for (int step = top; step > 0; step >>= 1)
                        if (place + step <= n && got + books[place + step] < need) {
                            place += step;
                            got += books[place];
                            picked += groups[place];
                        }
                    int frequency = n - place;
                    answer[v - 1] = picked + (need - got + frequency - 1) / frequency;  // viz: ask
                }
            }
            for (int k = first; k < first + size[head]; k++) {
                int s = subject[order[k]];
                if (cnt[s] != 0) {
                    change(groups, books, n, cnt[s], -1);
                    cnt[s] = 0;  // viz: clear
                }
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], subject = new int[n + 1], quota = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) subject[i] = in.nextInt();
        for (int i = 1; i <= n; i++) quota[i] = in.nextInt();
        int[] answer = minSubjects(n, parent, subject, quota);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
