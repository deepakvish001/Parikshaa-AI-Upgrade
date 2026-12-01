import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v) { val = v; }
    }

    static Node[] splitIntoBuses(Node head, int k) {
        // Count the yatris once.
        int n = 0;
        for (Node p = head; p != null; p = p.next) n++;
        int base = n / k, extra = n % k;  // every bus gets base; the first `extra` buses get one more
        Node[] parts = new Node[k];
        Node cur = head;
        for (int b = 0; b < k; b++) {
            int size = base + (b < extra ? 1 : 0);
            if (size == 0) {
                parts[b] = null;  // an empty bus: the chain has run out
                continue;
            }
            parts[b] = cur;
            for (int step = 0; step < size - 1; step++) {
                cur = cur.next;  // viz: walk
            }
            Node nxt = cur.next;  // save the rest before cutting
            cur.next = null;  // viz: cut
            cur = nxt;
        }
        return parts;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        Node head = null, tail = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node(in.nextInt());
            if (head == null) head = node;
            else tail.next = node;
            tail = node;
        }
        StringBuilder out = new StringBuilder();
        for (Node part : splitIntoBuses(head, k)) {
            int c = 0;
            StringBuilder vals = new StringBuilder();
            for (Node p = part; p != null; p = p.next) {
                c++;
                vals.append(' ').append(p.val);
            }
            out.append(c).append(vals).append('\n');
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
