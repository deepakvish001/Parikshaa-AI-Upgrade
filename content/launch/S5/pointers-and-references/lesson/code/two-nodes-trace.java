public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    // Print a name and then the chain that starts at p.
    static void show(String name, Node p) {
        StringBuilder sb = new StringBuilder(name + ": ");
        for (; p != null; p = p.next) sb.append(p.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }

    public static void main(String[] args) {
        Node a = new Node(1);             // node A
        Node b = new Node(2);             // node B
        show("a", a);
        show("b", b);
        a.next = b;                       // A -> B
        show("a", a);
        Node c = a;                       // c is a second name for A
        c.val = 7;                        // so this changes A
        show("a", a);
        b = new Node(3);                  // node C; b moves, A still points to B
        show("b", b);
        a.next.next = b;                  // B -> C
        show("a", a);
        c = c.next;                       // c moves one step: now B
        show("c", c);
        // No delete: the garbage collector frees the nodes when the program ends.
    }
}
