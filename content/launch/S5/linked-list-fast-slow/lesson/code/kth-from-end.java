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

    // The k-th node from the end (k = 1 is the tail), or null if the list is shorter than k.
    static Node kthFromEnd(Node head, int k) {
        Node lead = head;
        for (int i = 0; i < k; i++) {          // open a gap of k nodes
            if (lead == null) return null;
            lead = lead.next;
        }
        Node trail = head;
        while (lead != null) {                 // move both until lead falls off
            lead = lead.next;
            trail = trail.next;
        }
        return trail;
    }

    // Remove the k-th node from the end (1 <= k <= length). trail stops one node BEFORE it.
    static Node removeKthFromEnd(Node head, int k) {
        Node dummy = new Node(0, head);
        Node lead = dummy, trail = dummy;
        for (int i = 0; i < k; i++) lead = lead.next;
        while (lead.next != null) {
            lead = lead.next;
            trail = trail.next;
        }
        trail.next = trail.next.next;
        return dummy.next;
    }

    public static void main(String[] args) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v : new int[]{10, 20, 30, 40, 50, 60}) { tail.next = new Node(v, null); tail = tail.next; }
        Node head = dummy.next;
        printList(head);
        for (int k : new int[]{1, 3, 6, 7}) {
            Node p = kthFromEnd(head, k);
            System.out.println("k = " + k + " from the end: " + (p == null ? "the list is too short" : String.valueOf(p.val)));
        }
        head = removeKthFromEnd(head, 2);
        System.out.print("remove 2nd from end: ");
        printList(head);
        head = removeKthFromEnd(head, 5);
        System.out.print("remove 5th from end: ");
        printList(head);
        head = removeKthFromEnd(head, 1);
        System.out.print("remove 1st from end: ");
        printList(head);
    }
}
