public class Main {
    // One box of the chain: a value and a reference to the next box.
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    public static void main(String[] args) {
        // Three separate nodes, each made with new on the heap.
        Node a = new Node(10, null);
        Node b = new Node(20, null);
        Node c = new Node(30, null);

        // Join them: a -> b -> c. Now we only need the reference to the first node.
        a.next = b;
        b.next = c;
        Node head = a;

        // Walk from head to the end and print every value.
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);

        // The tail is the node whose next is null. Walk until we reach it.
        Node tail = head;
        while (tail.next != null) tail = tail.next;
        System.out.println("head holds " + head.val + ", tail holds " + tail.val);
        System.out.println("head->next->val = " + head.next.val);
        System.out.println("tail->next is " + (tail.next == null ? "null" : "a node"));

        // No delete in Java: once nothing refers to the nodes, the GC frees them.
        head = null;
    }
}
