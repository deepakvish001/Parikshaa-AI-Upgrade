import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int v;
        Node next;

        Node(int v) {
            this.v = v;
        }
    }

    // Relink the nodes so that v never goes down. Return the new first node.
    static Node sortReadings(Node head) {
        Node odd = head;
        Node evenChain = null;
        while (odd != null && odd.next != null) {
            Node even = odd.next;
            odd.next = even.next;
            even.next = evenChain;
            evenChain = even;
            odd = odd.next;
        }
        Node a = head;
        Node b = evenChain;
        Node dummy = new Node(0);
        Node tail = dummy;
        while (a != null && b != null) {
            if (a.v <= b.v) {
                tail.next = a;  // viz: spin
                a = a.next;
            } else {
                tail.next = b;  // viz: pace
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Node head = new Node(in.nextInt());
        Node last = head;
        for (int i = 1; i < n; i++) {
            last.next = new Node(in.nextInt());
            last = last.next;
        }
        StringBuilder out = new StringBuilder();
        for (Node p = sortReadings(head); p != null; p = p.next) out.append(p.v).append(' ');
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
