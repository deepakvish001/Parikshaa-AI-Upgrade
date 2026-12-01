public class Main {
    static class Node {
        int val;
        Node next;      // a reference to another Node, or null
        Node(int val) { this.val = val; this.next = null; }
    }

    public static void main(String[] args) {
        Node a = new Node(10);             // one Node on the heap; a holds a reference to it
        System.out.println("a->val = " + a.val);
        System.out.println("(*a).val = " + a.val);   // Java has only the dot
        a.val = 15;                                  // change the object through the reference
        System.out.println("after a->val = 15: " + a.val);

        Node b = new Node(20);
        a.next = b;                                  // a's node now refers to b's node
        System.out.println("a->next->val = " + a.next.val);

        // Always check for null before you follow a reference.
        if (b.next == null) System.out.println("b->next is null");

        // No delete in Java: drop the references and the garbage collector frees the nodes.
        a.next = null;
        b = null;
        a = null;
        System.out.println("both nodes deleted, a and b are null: " + (a == null && b == null ? "yes" : "no"));
    }
}
