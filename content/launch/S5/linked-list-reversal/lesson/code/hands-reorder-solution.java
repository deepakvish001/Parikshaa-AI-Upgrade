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
        if (head == null || head.next == null) return;
        Node slow = head, fast = head;            // the first middle
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node prev = null, cur = slow.next;        // reverse the second half
        slow.next = null;                         // cut
        while (cur != null) {
            Node next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        Node a = head, b = prev;                  // weave: a, b, a, b, ...
        while (b != null) {
            Node an = a.next, bn = b.next;
            a.next = b;
            b.next = an;
            a = an;
            b = bn;
        }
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
