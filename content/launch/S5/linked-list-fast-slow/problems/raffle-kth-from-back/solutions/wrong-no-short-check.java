import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int ticket;
        Node next;
        Node(int ticket) { this.ticket = ticket; }
    }

    static Node kthFromEnd(Node head, int k) {
        Node lead = head;
        // BUG: no check while opening the gap. When k > n, lead becomes null after n moves,
        // and the next lead.next throws NullPointerException.
        for (int i = 0; i < k; i++) lead = lead.next;
        Node trail = head;
        while (lead != null) {
            trail = trail.next;
            lead = lead.next;
        }
        return trail;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt(), k = in.nextInt();
            Node[] node = new Node[n + 1];
            for (int i = 1; i <= n; i++) node[i] = new Node(in.nextInt());
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                node[i].next = j == 0 ? null : node[j];
            }
            Node who = kthFromEnd(node[h], k);
            out.append(who != null ? String.valueOf(who.ticket) : "none").append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
