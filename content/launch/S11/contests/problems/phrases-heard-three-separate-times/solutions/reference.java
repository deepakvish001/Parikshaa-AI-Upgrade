import java.io.*;
import java.util.*;

public class Main {
    static int lowerBound(int[] a, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    
    static final class Group {
        int depth, size;
        int[] a = new int[1];
    
        void add(int x) {
            if (size == a.length) a = Arrays.copyOf(a, size * 2);
            int at = lowerBound(a, size, x);
            System.arraycopy(a, at, a, at + 1, size - at);
            a[at] = x;
            size++;
        }
    }
    
    static Group join(Group a, Group b) {
        if (a.size < b.size) {
            Group t = a;
            a = b;
            b = t;
        }
        for (int i = 0; i < b.size; i++) a.add(b.a[i]);
        return a;
    }
    
    // Return the number of different substrings that have three copies with no shared letter.
    static long countPhrases(String s) {
        int n = s.length();
        int[] sa = new int[n], rank = new int[n], lcp = new int[n + 1];
        long[] key = new long[n], order = new long[n];
        for (int i = 0; i < n; i++) rank[i] = s.charAt(i);
        for (int step = 1;; step *= 2) {
            for (int i = 0; i < n; i++) {
                key[i] = rank[i] * 100000L + (i + step < n ? rank[i + step] + 1 : 0);
                order[i] = key[i] * 100000L + i;
            }
            Arrays.sort(order);
            for (int i = 0; i < n; i++) sa[i] = (int) (order[i] % 100000L);
            rank[sa[0]] = 0;
            for (int i = 1; i < n; i++) rank[sa[i]] = rank[sa[i - 1]] + (key[sa[i - 1]] != key[sa[i]] ? 1 : 0);
            if (rank[sa[n - 1]] == n - 1) break;
        }
        for (int i = 0, h = 0; i < n; i++) {
            if (rank[i] == 0) {
                h = 0;
                continue;
            }
            int j = sa[rank[i] - 1];
            while (i + h < n && j + h < n && s.charAt(i + h) == s.charAt(j + h)) h++;
            lcp[rank[i]] = h;
            if (h > 0) h--;
        }
        long total = 0;
        Group[] st = new Group[n + 2];
        st[0] = new Group();
        int top = 0;
        for (int i = 1; i <= n; i++) {
            int h = lcp[i];
            Group cur = new Group();
            cur.add(sa[i - 1]);
            while (st[top].depth > h) {
                int depth = st[top].depth;
                Group pos = join(st[top--], cur);
                int above = Math.max(h, st[top].depth);
                int low = above, high = pos.size >= 3 ? depth : above;
                while (low < high) {
                    int mid = (low + high + 1) / 2;
                    int second = lowerBound(pos.a, pos.size, pos.a[0] + mid);
                    if (second < pos.size && pos.a[second] + mid <= pos.a[pos.size - 1]) low = mid;
                    else high = mid - 1;
                }
                total += low - above;  // viz: group
                cur = pos;
            }
            if (st[top].depth == h) {
                st[top] = join(st[top], cur);
                st[top].depth = h;
            } else {
                cur.depth = h;
                st[++top] = cur;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countPhrases(in.next()));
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
