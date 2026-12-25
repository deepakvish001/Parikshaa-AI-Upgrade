import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;

        Node(int val, Node next) {
            this.val = val;
            this.next = next;
        }
    }

    // Reverse groups of k nodes counted from the tail. Return the new head.
    static Node reverseFromTail(Node head, int k) {
        int n = 0;
        for (Node node = head; node != null; node = node.next) {
            n++;  // viz: count
        }
        Node dummy = new Node(0, head);
        Node before = dummy;
        for (int i = 0; i < n % k; i++) before = before.next;
        for (int group = 0; group < n / k; group++) {
            Node tail = before.next;
            for (int step = 0; step < k - 1; step++) {
                Node moved = tail.next;
                tail.next = moved.next;
                moved.next = before.next;
                before.next = moved;  // viz: move
            }
            before = tail;
        }
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        Node head = null;
        Node last = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node(in.nextInt(), null);
            if (last == null) head = node;
            else last.next = node;
            last = node;
        }
        StringBuilder out = new StringBuilder();
        for (Node node = reverseFromTail(head, k); node != null; node = node.next) out.append(node.val).append(' ');
        System.out.println(out.toString().trim());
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
