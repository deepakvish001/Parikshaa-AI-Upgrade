import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Unlink every code that appears more than once. Return the new head.
    static Node keepSingles(Node head) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null) {
            Node node = prev.next;
            if (node.next != null && node.next.val == node.val) {
                int bad = node.val;
                while (node != null && node.val == bad) node = node.next;
                prev.next = node;  // viz: skip
            } else {
                prev = node;  // viz: keep
            }
        }
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Node start = new Node(0, null);
        Node tail = start;
        for (int i = 0; i < n; i++) {
            tail.next = new Node(in.nextInt(), null);
            tail = tail.next;
        }
        StringBuilder out = new StringBuilder();
        for (Node node = keepSingles(start.next); node != null; node = node.next) out.append(node.val).append(' ');
        System.out.println(out.length() == 0 ? "-" : out.toString().trim());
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
