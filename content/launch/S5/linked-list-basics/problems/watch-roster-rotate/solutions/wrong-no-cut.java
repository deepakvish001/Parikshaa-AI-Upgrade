import java.io.*;
import java.util.*;

public class Main {
    static class Guard {
        int badge;
        Guard next;
        Guard(int badge) { this.badge = badge; }
    }

    static Guard rotateRight(Guard head, long k) {
        long n = 1;
        Guard tail = head;
        while (tail.next != null) {
            tail = tail.next;
            n++;
        }
        long r = k % n;
        if (r == 0) return head;
        Guard newTail = head;
        for (long i = 0; i < n - r - 1; i++) newTail = newTail.next;
        Guard newHead = newTail.next;
        tail.next = head;
        // BUG: newTail.next is never set to null, so the roster is now a circle and the print never ends.
        return newHead;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt();
            long k = in.nextLong();
            Guard[] g = new Guard[n + 1];
            for (int i = 1; i <= n; i++) g[i] = new Guard(in.nextInt());
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                g[i].next = j == 0 ? null : g[j];
            }
            Guard head = rotateRight(g[h], k);
            for (Guard cur = head; cur != null; cur = cur.next) {
                out.append(cur.badge).append(cur.next != null ? ' ' : '\n');
            }
        }
        System.out.print(out);
    }
}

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
