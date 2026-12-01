public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static void show(String what, Node head) {
        StringBuilder sb = new StringBuilder(what + ": ");
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }

    // Keep the list sorted: stop prev at the last node with value < v, then link after it.
    // The dummy makes "insert at the front" and "insert at the end" the same code.
    static Node insertSorted(Node head, int v) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null && prev.next.val < v) prev = prev.next;
        prev.next = new Node(v, prev.next);
        return dummy.next;
    }

    static int removed = 0;

    static Node removeAll(Node head, int x) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null) {
            if (prev.next.val == x) {
                prev.next = prev.next.next;        // Java: the GC frees the node
                removed++;
            } else {
                prev = prev.next;
            }
        }
        return dummy.next;
    }

    static int length(Node head) {
        int n = 0;
        for (Node cur = head; cur != null; cur = cur.next) n++;
        return n;
    }

    public static void main(String[] args) {
        Node head = null;
        for (int m : new int[]{50, 20, 70, 20, 40}) head = insertSorted(head, m);
        show("marks in order", head);

        head = removeAll(head, 20);
        show("remove all 20", head);
        System.out.println("removed " + removed + " nodes, length now " + length(head));

        head = insertSorted(head, 10);             // goes to the front
        head = insertSorted(head, 90);             // goes to the end
        head = insertSorted(head, 60);             // goes in the middle
        show("insert 10, 90, 60", head);
        System.out.println("length = " + length(head));

        head = null;                               // nothing refers to the nodes now
        System.out.println("freed, head is " + (head == null ? "null" : "not null"));
    }
}
