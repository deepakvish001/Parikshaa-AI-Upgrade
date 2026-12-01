import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int code;
        Node next;
        Node(int code) { this.code = code; }
    }

    static Node deleteMiddle(Node head) {
        Node prev = null, slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        // BUG: no dummy node. With 1 or 2 coaches the middle is the first coach, the loop never
        // runs, prev is still null, and prev.next throws NullPointerException.
        prev.next = slow.next;
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt();
            Node[] node = new Node[n + 1];
            for (int i = 1; i <= n; i++) node[i] = new Node(in.nextInt());
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                node[i].next = j == 0 ? null : node[j];
            }
            Node head = deleteMiddle(node[h]);
            if (head == null) out.append("empty\n");
            for (Node cur = head; cur != null; cur = cur.next) {
                out.append(cur.code).append(cur.next != null ? ' ' : '\n');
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
