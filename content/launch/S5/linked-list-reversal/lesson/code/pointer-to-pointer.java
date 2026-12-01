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
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(' ');
        return sb.append('|').toString();
    }

    // Java has no pointer to a reference, so a dummy node plays that role:
    // prev.next is "the link we may rewrite".
    static Node removeAll(Node head, int x) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null) {
            if (prev.next.val == x) prev.next = prev.next.next;   // the GC frees the node
            else prev = prev.next;
        }
        return dummy.next;
    }

    static Node insertSorted(Node head, int v) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null && prev.next.val < v) prev = prev.next;
        prev.next = new Node(v, prev.next);
        return dummy.next;
    }

    // Iterative on purpose: a recursive reverse would need 1000000 frames and throw StackOverflowError.
    static Node reverseList(Node head) {
        Node prev = null;
        while (head != null) { Node next = head.next; head.next = prev; prev = head; head = next; }
        return prev;
    }

    public static void main(String[] args) {
        Node head = removeAll(build(3, 1, 3, 3, 2, 3), 3);
        System.out.println("remove 3s: " + show(head));

        head = removeAll(build(7, 7, 7), 7);
        System.out.println("remove 7s: " + show(head));

        head = build(1, 4, 9);
        for (int v : new int[]{0, 5, 10, 4}) head = insertSorted(head, v);
        System.out.println("insert 0 5 10 4: " + show(head));

        // A list of 1000000 nodes: the loop reverses it with O(1) stack.
        int[] big = new int[1000000];
        for (int i = 0; i < big.length; i++) big[i] = i + 1;
        head = reverseList(build(big));
        Node last = head;
        while (last.next != null) last = last.next;
        System.out.println("1000000 nodes reversed by the loop: head " + head.val + ", tail " + last.val);
    }
}
