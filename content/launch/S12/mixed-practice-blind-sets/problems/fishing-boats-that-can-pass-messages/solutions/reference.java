import java.io.*;
import java.util.*;

public class Main {
    static int[] group, members;

    static int find(int a) {
        while (group[a] != a) {
            group[a] = group[group[a]];
            a = group[a];
        }
        return a;
    }

    static int firstAtLeast(int[] ys, int len, long value) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ys[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // boats[i] = {x, y}. Return {number of groups, size of the biggest}.
    static int[] radioGroups(int X, int Y, int[][] boats) {
        Arrays.sort(boats, (p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : Integer.compare(p[1], q[1]));
        int n = boats.length, len = 0;
        int[] all = new int[n];
        for (int i = 0; i < n; i++) all[i] = boats[i][1];
        Arrays.sort(all);
        for (int i = 0; i < n; i++)
            if (len == 0 || all[len - 1] != all[i]) all[len++] = all[i];
        int size = 1;
        while (size < len) size *= 2;
        int[] tree = new int[2 * size];
        Arrays.fill(tree, -1);
        group = new int[n];
        members = new int[n];
        for (int i = 0; i < n; i++) {
            group[i] = i;
            members[i] = 1;
        }
        int groups = n, biggest = 1;
        for (int i = 0; i < n; i++) {
            int x = boats[i][0], y = boats[i][1];
            int mid = firstAtLeast(all, len, y);
            int[][] range = {{mid, firstAtLeast(all, len, (long) y + Y + 1)}, {firstAtLeast(all, len, (long) y - Y), mid + 1}};
            for (int[] r : range) {
                int best = -1;
                for (int lo = r[0] + size, hi = r[1] + size; lo < hi; lo >>= 1, hi >>= 1) {
                    if ((lo & 1) == 1) best = Math.max(best, tree[lo++]);
                    if ((hi & 1) == 1) best = Math.max(best, tree[--hi]);
                }
                if (best >= 0 && x - boats[best][0] <= X) {
                    int a = find(i), b = find(best);
                    if (a != b) {
                        group[a] = b;
                        members[b] += members[a];
                        biggest = Math.max(biggest, members[b]);
                        groups--;
                    }
                }
            }
            for (int node = size + mid; node > 0; node >>= 1) tree[node] = i;  // viz: put
        }
        return new int[] {groups, biggest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), X = in.nextInt(), Y = in.nextInt();
        int[][] boats = new int[n][2];
        for (int i = 0; i < n; i++) {
            boats[i][0] = in.nextInt();
            boats[i][1] = in.nextInt();
        }
        int[] answer = radioGroups(X, Y, boats);
        System.out.println(answer[0] + " " + answer[1]);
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
