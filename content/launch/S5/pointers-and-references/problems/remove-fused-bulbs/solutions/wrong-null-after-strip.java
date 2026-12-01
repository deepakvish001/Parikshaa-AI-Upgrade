import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int id, col;
        Node next;
        Node(int id, int col) { this.id = id; this.col = col; }
    }

    static Node removeAll(Node head, int v) {
        // Strip the fused bulbs at the front first.
        while (head != null && head.col == v) head = head.next;
        // BUG: if every bulb was fused, head is null here and cur.next throws NullPointerException.
        Node cur = head;
        while (cur.next != null) {
            if (cur.next.col == v) cur.next = cur.next.next;
            else cur = cur.next;
        }
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt(), v = in.nextInt();
            Node[] node = new Node[n + 1];
            int[] col = new int[n + 1];
            for (int i = 1; i <= n; i++) col[i] = in.nextInt();
            for (int i = 1; i <= n; i++) node[i] = new Node(i, col[i]);
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                node[i].next = j == 0 ? null : node[j];
            }
            Node head = removeAll(node[h], v);
            if (head == null) {
                out.append("EMPTY\n");
                continue;
            }
            for (Node cur = head; cur != null; cur = cur.next) {
                out.append(cur.id).append(cur.next != null ? ' ' : '\n');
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
