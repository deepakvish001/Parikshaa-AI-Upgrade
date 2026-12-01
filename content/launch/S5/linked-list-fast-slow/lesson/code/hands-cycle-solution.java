import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Return the node where the cycle starts, or null if the list has no cycle. O(1) extra space.
    static Node detectCycle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                slow = head;                    // phase 2: both move by 1
                while (slow != fast) { slow = slow.next; fast = fast.next; }
                return slow;
            }
        }
        return null;                            // fast fell off: no cycle
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        Node[] nodes = new Node[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nodes[i] = new Node((int) in.nval, null);
            if (i > 0) nodes[i - 1].next = nodes[i];
        }
        in.nextToken();
        int pos = (int) in.nval;
        if (pos >= 0) nodes[n - 1].next = nodes[pos];

        Node start = detectCycle(nodes[0]);
        if (start == null) {
            System.out.println("no cycle");
            return;
        }
        int index = 0;
        for (Node cur = nodes[0]; cur != start; cur = cur.next) index++;
        int len = 1;
        for (Node cur = start.next; cur != start; cur = cur.next) len++;
        System.out.println("cycle starts at index " + index + ", value " + start.val + ", length " + len);
    }
}
