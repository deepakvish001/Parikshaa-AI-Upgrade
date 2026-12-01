public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Build a chain of the given values, ending in rest (the shared part, or null).
    static Node chain(int[] vals, Node rest) {
        Node head = rest;
        for (int i = vals.length - 1; i >= 0; i--) head = new Node(vals[i], head);
        return head;
    }

    static int length(Node h) {
        int n = 0;
        for (; h != null; h = h.next) n++;
        return n;
    }

    // Way 1: move the longer list ahead by the difference, then walk both together.
    static Node meetByLength(Node a, Node b) {
        int la = length(a), lb = length(b);
        while (la > lb) { a = a.next; la--; }
        while (lb > la) { b = b.next; lb--; }
        while (a != b) { a = a.next; b = b.next; }  // compare references, not values
        return a;
    }

    static int moves;

    // Way 2: each reference walks its own list, then jumps to the other list's head.
    // Both walk lenA + lenB nodes in total, so they line up at the shared node (or both at null).
    static Node meetBySwitch(Node headA, Node headB) {
        Node a = headA, b = headB;
        moves = 0;
        while (a != b) {
            a = (a == null) ? headB : a.next;
            b = (b == null) ? headA : b.next;
            moves++;
        }
        return a;
    }

    static void report(String name, Node x, Node y) {
        Node p = meetByLength(x, y);
        Node q = meetBySwitch(x, y);
        System.out.println(name + ": lengths " + length(x) + " and " + length(y) + ", "
                + (p == null ? "no shared node" : "first shared node holds " + p.val)
                + ", switch trick agrees: " + (p == q ? "yes" : "no") + ", moves = " + moves);
    }

    public static void main(String[] args) {
        Node shared = chain(new int[]{9, 4, 6}, null);
        Node A = chain(new int[]{3, 8, 1}, shared);          // 3 8 1 9 4 6
        Node B = chain(new int[]{5, 2}, shared);             // 5 2 9 4 6
        Node C = chain(new int[]{3, 8, 1, 9, 4, 6}, null);   // same values as A, but its own nodes
        report("A and B", A, B);
        report("A and C", A, C);
        report("B and B", B, B);
    }
}
