import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Reorder L0 -> L1 -> ... -> Ln into L0 -> Ln -> L1 -> Ln-1 -> ... in place.
    // Move nodes, do not copy values. O(1) extra space.
    static void reorder(Node head) {
        // TODO: find the first middle, cut, reverse the second half, then weave the two halves
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            tail.next = new Node((int) in.nval, null);
            tail = tail.next;
        }
        Node head = dummy.next;
        reorder(head);

        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }
}
