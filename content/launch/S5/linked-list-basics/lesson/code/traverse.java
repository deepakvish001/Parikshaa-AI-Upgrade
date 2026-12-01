public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static void printList(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }

    // Every method below is the same loop: start at head, stop at null.
    static int length(Node head) {
        int n = 0;
        for (Node cur = head; cur != null; cur = cur.next) n++;
        return n;
    }

    static long sum(Node head) {
        long s = 0;
        for (Node cur = head; cur != null; cur = cur.next) s += cur.val;
        return s;
    }

    // Index (from 0) of the first node holding x, or -1 if there is none.
    static int indexOf(Node head, int x) {
        int i = 0;
        for (Node cur = head; cur != null; cur = cur.next, i++)
            if (cur.val == x) return i;
        return -1;
    }

    // The node at index k, or null if the list is shorter. O(k) steps, no a[k].
    static Node nodeAt(Node head, int k) {
        Node cur = head;
        while (cur != null && k > 0) { cur = cur.next; k--; }
        return cur;
    }

    public static void main(String[] args) {
        // Build 4 -> 9 -> 2 -> 9 -> 7 by adding at the end with a tail reference.
        Node head = null, tail = null;
        for (int v : new int[]{4, 9, 2, 9, 7}) {
            Node n = new Node(v, null);
            if (head == null) head = tail = n;
            else { tail.next = n; tail = n; }
        }
        printList(head);
        System.out.println("length = " + length(head));
        System.out.println("sum = " + sum(head));
        System.out.println("first 9 at index " + indexOf(head, 9));
        System.out.println("first 5 at index " + indexOf(head, 5));
        Node p = nodeAt(head, 3);
        System.out.println("value at index 3 = " + p.val);
        System.out.println("index 8 is " + (nodeAt(head, 8) == null ? "past the end" : "a node"));
    }
}
