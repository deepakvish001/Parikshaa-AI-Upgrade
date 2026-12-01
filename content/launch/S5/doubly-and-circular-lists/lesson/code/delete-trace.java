public class Main {
    static class Node {
        int val;
        Node prev, next;
        Node(int val) { this.val = val; }
    }

    static Node H = new Node(0), T = new Node(0);  // the two sentinels

    static String name(Node p) {
        if (p == null) return "null";
        if (p == H) return "H";
        if (p == T) return "T";
        return String.valueOf(p.val);
    }

    static void walk() {
        StringBuilder s = new StringBuilder("after: forward");
        for (Node p = H.next; p != T; p = p.next) s.append(" ").append(p.val);
        s.append(", backward");
        for (Node p = T.prev; p != H; p = p.prev) s.append(" ").append(p.val);
        System.out.println(s);
    }

    // Delete x. The same steps for the first, a middle or the last node.
    static void removeNode(Node x) {
        Node p = x.prev;
        Node n = x.next;
        System.out.println("delete " + name(x) + ": p = " + name(x) + ".prev = " + name(p)
                + ", n = " + name(x) + ".next = " + name(n));
        p.next = n;
        System.out.println("step 1: p.next = n, so " + name(p) + ".next = " + name(n) + " (was " + name(x) + ")");
        n.prev = p;
        System.out.println("step 2: n.prev = p, so " + name(n) + ".prev = " + name(p) + " (was " + name(x) + ")");
        x.prev = x.next = null;
        System.out.println("step 3: clear " + name(x) + ": " + name(x) + ".prev = null, " + name(x) + ".next = null");
    }

    public static void main(String[] args) {
        Node a = new Node(10), b = new Node(20), c = new Node(30), d = new Node(40);
        Node[] order = {H, a, b, c, d, T};
        for (int i = 0; i < 6; i++) {
            order[i].prev = i > 0 ? order[i - 1] : null;
            order[i].next = i < 5 ? order[i + 1] : null;
        }
        System.out.println("list: H <-> 10 <-> 20 <-> 30 <-> 40 <-> T");
        removeNode(c);   // a middle node
        walk();
        removeNode(a);   // the first real node: no special case, its p is H
        walk();
    }
}
