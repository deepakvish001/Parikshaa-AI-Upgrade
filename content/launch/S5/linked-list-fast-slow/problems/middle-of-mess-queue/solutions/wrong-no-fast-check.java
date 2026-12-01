import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int token;
        Node next;
        Node(int token) { this.token = token; }
    }

    static Node middleNode(Node head) {
        Node slow = head, fast = head;
        // BUG: only fast.next is checked. On an even queue fast jumps from the second-last
        // student to null, and the next test fast.next throws NullPointerException.
        while (fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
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
            out.append(middleNode(node[h]).token).append('\n');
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
