public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Build 1 -> 2 -> ... -> n and return the head.
    static Node build(int n) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v = 1; v <= n; v++) { tail.next = new Node(v, null); tail = tail.next; }
        return dummy.next;
    }

    // fast != null && fast.next != null: on an even length, slow stops on the SECOND middle.
    static Node secondMiddle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    // fast.next != null && fast.next.next != null: on an even length, slow stops on the FIRST middle.
    static Node firstMiddle(Node head) {
        if (head == null) return null;
        Node slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 6; n++) {
            Node head = build(n);
            System.out.println("n = " + n + ": second middle " + secondMiddle(head).val
                    + ", first middle " + firstMiddle(head).val);
        }
        System.out.println("empty list: " + (secondMiddle(null) == null ? "no middle" : "a node"));
    }
}
