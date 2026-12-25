import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int pin;
        Node next;
        Node(int pin) { this.pin = pin; }
    }

    // heads[i] is the first node of chain i, or null. Return the first node of the joined chain.
    static Node mergeBags(Node[] heads) {
        PriorityQueue<Node> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.pin, b.pin));
        for (Node head : heads)
            if (head != null) heap.add(head);
        Node dummy = new Node(0);
        Node tail = dummy;
        while (!heap.isEmpty()) {
            Node node = heap.poll();
            tail.next = node;
            tail = node;  // viz: link
            if (node.next != null) heap.add(node.next);
        }
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        Node[] heads = new Node[k];
        for (int i = 0; i < k; i++) {
            int c = in.nextInt();
            Node dummy = new Node(0), tail = dummy;
            while (c-- > 0) {
                tail.next = new Node(in.nextInt());
                tail = tail.next;
            }
            heads[i] = dummy.next;
        }
        StringBuilder out = new StringBuilder();
        for (Node node = mergeBags(heads); node != null; node = node.next) out.append(node.pin).append(' ');
        System.out.println(out.length() == 0 ? "EMPTY" : out.toString().trim());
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
