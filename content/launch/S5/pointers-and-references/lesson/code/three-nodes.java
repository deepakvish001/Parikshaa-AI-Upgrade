public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Walk from head to the end and print every value.
    static void printList(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) {
            sb.append(cur.val).append(" -> ");
        }
        sb.append("null");
        System.out.println(sb);
    }

    public static void main(String[] args) {
        // Make three separate nodes, then join them: a -> b -> c.
        Node a = new Node(10, null);
        Node b = new Node(20, null);
        Node c = new Node(30, null);
        a.next = b;
        b.next = c;
        Node head = a;
        printList(head);

        // Count and add while walking.
        int count = 0, sum = 0;
        for (Node cur = head; cur != null; cur = cur.next) {
            count++;
            sum += cur.val;
        }
        System.out.println("count = " + count + ", sum = " + sum);

        // Put a new node in front: it points to the old head, then head moves to it.
        Node front = new Node(5, head);
        head = front;
        printList(head);

        // Find the first node with value 20 and change it through the found reference.
        Node found = head;
        while (found != null && found.val != 20) found = found.next;
        if (found != null) found.val = 25;
        printList(head);
        System.out.println("b->val is now " + b.val);

        // No delete: once head is null, nothing refers to the nodes and GC frees them.
        head = null;
    }
}
