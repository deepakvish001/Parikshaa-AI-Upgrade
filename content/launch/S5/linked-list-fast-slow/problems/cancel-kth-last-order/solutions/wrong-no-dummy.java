import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int amount;
        Node next;
        Node(int amount) { this.amount = amount; }
    }

    static Node removeKthFromEnd(Node head, int k) {
        Node lead = head, trail = head;
        for (int i = 0; i < k; i++) lead = lead.next;
        // BUG: no dummy. When k = n the first order must go, lead is already null here,
        // and lead.next throws NullPointerException.
        while (lead.next != null) {
            trail = trail.next;
            lead = lead.next;
        }
        trail.next = trail.next.next;
        return head;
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
            Node head = removeKthFromEnd(node[h], k);
            if (head == null) out.append("empty\n");
            for (Node cur = head; cur != null; cur = cur.next) {
                out.append(cur.amount).append(cur.next != null ? ' ' : '\n');
            }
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
