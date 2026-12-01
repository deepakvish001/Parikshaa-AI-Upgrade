import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next, random;  // random: any node of the same list, or null
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Way 1: a hash map from each old node to its copy. O(n) time, O(n) extra space.
    // Node does not override equals or hashCode, so the map compares identity.
    static Node copyWithMap(Node head) {
        Map<Node, Node> copyOf = new HashMap<>();
        for (Node p = head; p != null; p = p.next) copyOf.put(p, new Node(p.val, null));
        for (Node p = head; p != null; p = p.next) {
            copyOf.get(p).next = copyOf.get(p.next);      // get(null) gives null
            copyOf.get(p).random = copyOf.get(p.random);
        }
        return copyOf.get(head);
    }

    // Way 2: weave each copy right after its original. O(n) time, O(1) extra space.
    static Node copyByWeaving(Node head) {
        if (head == null) return null;
        for (Node p = head; p != null; p = p.next.next)          // A A' B B' C C'
            p.next = new Node(p.val, p.next);
        for (Node p = head; p != null; p = p.next.next)          // copy of random = random's next
            p.next.random = p.random != null ? p.random.next : null;
        Node copyHead = head.next;
        for (Node p = head; p != null; p = p.next) {              // unweave: restore both lists
            Node c = p.next;
            p.next = c.next;
            c.next = c.next != null ? c.next.next : null;
        }
        return copyHead;
    }

    static String show(Node head) {
        StringBuilder s = new StringBuilder();
        for (Node p = head; p != null; p = p.next)
            s.append(" ").append(p.val).append("(r=").append(p.random != null ? String.valueOf(p.random.val) : "null").append(")");
        return s.toString();
    }

    // Same shape: same values, and each random points at the same position.
    // No shared nodes: no node of the copy is a node of the original.
    static boolean sameShapeNoShare(Node a, Node b) {
        Map<Node, Integer> ia = new IdentityHashMap<>(), ib = new IdentityHashMap<>();
        int i = 0;
        for (Node p = a; p != null; p = p.next) ia.put(p, i++);
        i = 0;
        for (Node p = b; p != null; p = p.next) { if (ia.containsKey(p)) return false; ib.put(p, i++); }
        if (ia.size() != ib.size()) return false;
        for (Node p = a, q = b; p != null; p = p.next, q = q.next) {
            if (p.val != q.val) return false;
            int ra = p.random != null ? ia.get(p.random) : -1, rb = q.random != null ? ib.get(q.random) : -1;
            if (ra != rb) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        int[] vals = {7, 13, 11, 10, 1};
        int[] rnd = {-1, 0, 4, 2, 0};  // position of each random, -1 = null
        Node[] v = new Node[5];
        for (int i = 4; i >= 0; i--) v[i] = new Node(vals[i], i + 1 < 5 ? v[i + 1] : null);
        for (int i = 0; i < 5; i++) v[i].random = rnd[i] >= 0 ? v[rnd[i]] : null;
        Node head = v[0];
        System.out.println("original:" + show(head));
        Node c1 = copyWithMap(head);
        System.out.println("map copy:" + show(c1) + " | ok: " + (sameShapeNoShare(head, c1) ? "yes" : "no"));
        Node c2 = copyByWeaving(head);
        System.out.println("weave copy:" + show(c2) + " | ok: " + (sameShapeNoShare(head, c2) ? "yes" : "no"));
        System.out.println("original after weaving:" + show(head));
        System.out.println("empty list copy is null: " + (copyByWeaving(null) == null ? "yes" : "no"));

        // 100000 nodes with random pointers picked by a fixed number generator.
        int n = 100000;
        Node[] b = new Node[n];
        for (int i = n - 1; i >= 0; i--) b[i] = new Node(i % 1000, i + 1 < n ? b[i + 1] : null);
        long x = 12345;
        for (int i = 0; i < n; i++) {
            x = (x * 1103515245L + 12345) % 2147483648L;
            int r = (int) (x % (n + 1)) - 1;  // -1 means null
            b[i].random = r >= 0 ? b[r] : null;
        }
        Node bc1 = copyWithMap(b[0]);
        Node bc2 = copyByWeaving(b[0]);
        System.out.println("big: " + n + " nodes, map copy ok: " + (sameShapeNoShare(b[0], bc1) ? "yes" : "no")
                + ", weave copy ok: " + (sameShapeNoShare(b[0], bc2) ? "yes" : "no"));
    }
}
