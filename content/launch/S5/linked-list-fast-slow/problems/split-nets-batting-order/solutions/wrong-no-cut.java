import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int reg;
        Node next;
        Node(int reg) { this.reg = reg; }
    }

    static Node splitHalves(Node head) {
        Node slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // BUG: the second half is found, but slow.next is never set to null, so the first
        // half still runs on into the second half and prints the whole batting order.
        return slow.next;
    }

    static void printHalf(Node cur, StringBuilder out) {
        if (cur == null) {
            out.append("empty\n");
            return;
        }
        for (; cur != null; cur = cur.next) out.append(cur.reg).append(cur.next != null ? ' ' : '\n');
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
            Node second = splitHalves(node[h]);
            printHalf(node[h], out);
            printHalf(second, out);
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
