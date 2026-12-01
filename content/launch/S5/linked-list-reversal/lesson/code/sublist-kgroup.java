public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static Node build(int n) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v = 1; v <= n; v++) { tail.next = new Node(v, null); tail = tail.next; }
        return dummy.next;
    }

    static String show(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(' ');
        return sb.append('|').toString();
    }

    // Reverse positions l..r (1-based, 1 <= l <= r <= length). One pass, O(1) space.
    static Node reverseBetween(Node head, int l, int r) {
        Node dummy = new Node(0, head);
        Node before = dummy;                       // the node just before position l
        for (int i = 1; i < l; i++) before = before.next;
        Node first = before.next;                  // becomes the last node of the reversed part
        Node prev = null, cur = first;
        for (int i = l; i <= r; i++) {             // the usual dance, r - l + 1 times
            Node next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        before.next = prev;                        // stitch: front part -> new start of the block
        first.next = cur;                          // stitch: end of the block -> the rest
        return dummy.next;
    }

    // Reverse every full group of k nodes. A last group shorter than k stays as it is.
    static Node reverseKGroup(Node head, int k) {
        Node dummy = new Node(0, head);
        Node before = dummy;
        while (true) {
            Node check = before;                   // are there k more nodes?
            for (int i = 0; i < k && check != null; i++) check = check.next;
            if (check == null) break;              // fewer than k left: keep them
            Node first = before.next;
            Node prev = null, cur = first;
            for (int i = 0; i < k; i++) {
                Node next = cur.next;
                cur.next = prev;
                prev = cur;
                cur = next;
            }
            before.next = prev;
            first.next = cur;
            before = first;                        // the old first node is now the group's tail
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        int[][] ranges = {{2, 5}, {1, 8}, {4, 4}, {6, 8}};
        for (int[] g : ranges) {
            Node head = reverseBetween(build(8), g[0], g[1]);
            System.out.println("reverse [" + g[0] + ", " + g[1] + "] of 1..8: " + show(head));
        }
        for (int k : new int[]{1, 2, 3, 4, 8, 9}) {
            Node head = reverseKGroup(build(8), k);
            System.out.println("k = " + k + " on 1..8: " + show(head));
        }
    }
}
