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

    // head is the card with the most significant digit. Return the head of number + 1.
    static Node addOne(Node head) {
        Node last = null;
        for (Node node = head; node != null; node = node.next) {
            if (node.val != 9) last = node;  // viz: scan
        }
        if (last == null) {
            head = new Node(0, head);
            last = head;
        }
        last.val++;  // viz: up
        for (Node node = last.next; node != null; node = node.next) {
            node.val = 0;  // viz: zero
        }
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Node head = null;
        Node tail = null;
        for (int i = 0; i < n; i++) {
            Node node = new Node(in.nextInt(), null);
            if (tail == null) head = node;
            else tail.next = node;
            tail = node;
        }
        StringBuilder out = new StringBuilder();
        for (Node node = addOne(head); node != null; node = node.next) out.append(node.val).append(' ');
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
