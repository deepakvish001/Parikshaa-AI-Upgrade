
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

    static Node build(int[] vals) {
        Node dummy = new Node(0, null);
        Node tail = dummy;                         // with a dummy, tail is never null
        for (int v : vals) { tail.next = new Node(v, null); tail = tail.next; }
        return dummy.next;
    }

    // With a dummy in front, the head is just "the node after dummy".
    // No special case: prev always exists.
    static Node deleteValue(Node head, int x) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null && prev.next.val != x) prev = prev.next;
        if (prev.next != null) prev.next = prev.next.next;
        return dummy.next;                         // the head may have changed
    }

    static Node deleteAt(Node head, int pos) {
        Node dummy = new Node(0, head);
        Node prev = dummy;                         // dummy is "index -1"
        for (int i = 0; i < pos && prev.next != null; i++) prev = prev.next;
        if (pos >= 0 && prev.next != null) prev.next = prev.next.next;
        return dummy.next;
    }

    // Remove every node with value x. prev moves only when we keep a node.
    static Node removeAll(Node head, int x) {
        Node dummy = new Node(0, head);
        Node prev = dummy;
        while (prev.next != null) {
            if (prev.next.val == x) prev.next = prev.next.next;
            else prev = prev.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        Node head = build(new int[]{5, 1, 5, 2, 5, 3});
        show("start", head);
        head = deleteValue(head, 5);               // the head itself goes
        show("delete value 5", head);
        head = deleteAt(head, 4);                  // the last node goes
        show("delete index 4", head);
        head = removeAll(head, 5);
        show("remove all 5", head);
        head = deleteAt(head, 7);                  // no index 7: nothing happens
        show("delete index 7", head);
        head = removeAll(head, 1);
        head = removeAll(head, 2);
        show("remove all 1 and 2", head);
        head = deleteValue(head, 2);               // deleting from an empty list is safe
        show("delete value 2", head);
    }
}
