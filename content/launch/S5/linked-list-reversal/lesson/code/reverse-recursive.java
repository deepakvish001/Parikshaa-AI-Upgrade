public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static Node build(int... a) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v : a) { tail.next = new Node(v, null); tail = tail.next; }
        return dummy.next;
    }

    static String show(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        return sb.append("null").toString();
    }

    static boolean trace = false;
    static int calls = 0, maxDepth = 0;

    // Promise: reverse the list that starts at head and return its new head.
    static Node reverseRec(Node head, int depth) {
        calls++;
        maxDepth = Math.max(maxDepth, depth);
        String pad = "  ".repeat(depth - 1);
        if (head == null || head.next == null) {            // base case: 0 or 1 node
            if (trace) System.out.println(pad + "reverse(" + head.val + "): one node, return it");
            return head;
        }
        if (trace) System.out.println(pad + "reverse(" + head.val + "): trust reverse(" + head.next.val + ")");
        Node newHead = reverseRec(head.next, depth + 1);    // leap of faith: the rest is reversed
        Node second = head.next;                            // still my old next, now the tail of the rest
        second.next = head;                                 // fix link 1: it points back to me
        head.next = null;                                   // fix link 2: I am the new tail
        if (trace) System.out.println(pad + "back in reverse(" + head.val + "): " + second.val + " -> "
                + head.val + ", " + head.val + " -> null");
        return newHead;
    }

    public static void main(String[] args) {
        trace = true;
        Node head = build(1, 2, 3, 4);
        head = reverseRec(head, 1);
        System.out.println("result: " + show(head));

        trace = false;
        for (int n : new int[]{0, 1, 6, 1000}) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i + 1;
            calls = 0; maxDepth = 0;
            head = reverseRec(build(a), 1);
            System.out.println("n = " + n + ": head " + (head != null ? String.valueOf(head.val) : "null")
                    + ", calls " + calls + ", deepest stack " + maxDepth);
        }
    }
}
