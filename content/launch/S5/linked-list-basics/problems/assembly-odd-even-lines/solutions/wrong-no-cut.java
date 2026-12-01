import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int roll;
        Node next;
        Node(int roll) { this.roll = roll; }
    }

    static Node regroup(Node head) {
        Node oddDummy = new Node(0), evenDummy = new Node(0);
        Node oddTail = oddDummy, evenTail = evenDummy;
        int pos = 1;
        for (Node cur = head; cur != null; cur = cur.next, pos++) {
            if (pos % 2 == 1) {
                oddTail.next = cur;
                oddTail = cur;
            } else {
                evenTail.next = cur;
                evenTail = cur;
            }
        }
        // BUG: evenTail.next is never set to null. When n is odd, the last even student still
        // points to the last odd student, so the joined line is a loop and the print never ends.
        oddTail.next = evenDummy.next;
        return oddDummy.next;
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
            Node head = regroup(node[h]);
            for (Node cur = head; cur != null; cur = cur.next) {
                out.append(cur.roll).append(cur.next != null ? ' ' : '\n');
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
