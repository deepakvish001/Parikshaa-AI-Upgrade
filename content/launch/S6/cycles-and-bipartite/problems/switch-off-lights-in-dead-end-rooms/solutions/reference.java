import java.io.*;
import java.util.*;

public class Main {
    static int[] stillLit(int n, int[] a, int[] b, int[] offices) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m], cnt = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0, e = 0; i < m; i++) {
            to[e] = b[i];
            next[e] = head[a[i]];
            head[a[i]] = e++;
            to[e] = a[i];
            next[e] = head[b[i]];
            head[b[i]] = e++;
            cnt[a[i]]++;
            cnt[b[i]]++;
        }
        boolean[] office = new boolean[n + 1], off = new boolean[n + 1];
        for (int room : offices) office[room] = true;
        int[] ready = new int[n];
        int size = 0;
        for (int r = 1; r <= n; r++)
            if (!office[r] && cnt[r] <= 1) ready[size++] = r;
        int rooms = n, halls = m;
        for (int i = 0; i < size; i++) {
            int room = ready[i];
            off[room] = true;
            rooms--;
            halls -= cnt[room];  // viz: off
            for (int e = head[room]; e >= 0; e = next[e]) {
                int x = to[e];
                if (!off[x]) {
                    cnt[x]--;
                    if (cnt[x] == 1 && !office[x]) ready[size++] = x;
                }
            }
        }
        return new int[] {rooms, halls};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] offices = new int[k];
        for (int i = 0; i < k; i++) offices[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] answer = stillLit(n, a, b, offices);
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
