public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // The list keeps two references: the first node and the last node.
    static class List {
        Node head = null;
        Node tail = null;
    }

    static void show(String what, List L) {
        StringBuilder sb = new StringBuilder(what + ": ");
        for (Node cur = L.head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        if (L.tail != null) sb.append("  (tail ").append(L.tail.val).append(")");
        System.out.println(sb);
    }

    // O(1): the new node points to the old head, then head moves.
    static void pushFront(List L, int v) {
        Node n = new Node(v, L.head);
        L.head = n;
        if (L.tail == null) L.tail = n;            // the list was empty
    }

    // O(1) because we keep tail. Without tail we would walk the whole list.
    static void pushBack(List L, int v) {
        Node n = new Node(v, null);
        if (L.tail == null) { L.head = L.tail = n; return; }
        L.tail.next = n;
        L.tail = n;
    }

    // O(1): p is a node we already hold.
    static void insertAfter(List L, Node p, int v) {
        Node n = new Node(v, p.next);              // link the new node first
        p.next = n;                                // then point p to it
        if (p == L.tail) L.tail = n;
    }

    // Delete the first node with value x. Note the special case for the head.
    static boolean deleteValue(List L, int x) {
        if (L.head == null) return false;
        if (L.head.val == x) {
            L.head = L.head.next;
            if (L.head == null) L.tail = null;
            return true;
        }
        Node prev = L.head;
        while (prev.next != null && prev.next.val != x) prev = prev.next;
        if (prev.next == null) return false;       // x is not in the list
        Node gone = prev.next;
        prev.next = gone.next;                     // jump over the node
        if (gone == L.tail) L.tail = prev;
        return true;
    }

    // Delete the node at index pos (from 0). The same head special case again.
    static boolean deleteAt(List L, int pos) {
        if (L.head == null || pos < 0) return false;
        if (pos == 0) {
            L.head = L.head.next;
            if (L.head == null) L.tail = null;
            return true;
        }
        Node prev = L.head;
        for (int i = 0; i < pos - 1 && prev != null; i++) prev = prev.next;
        if (prev == null || prev.next == null) return false;
        Node gone = prev.next;
        prev.next = gone.next;
        if (gone == L.tail) L.tail = prev;
        return true;
    }

    public static void main(String[] args) {
        List L = new List();
        pushFront(L, 20);
        pushFront(L, 10);
        show("push front 20, 10", L);
        pushBack(L, 40);
        show("push back 40", L);
        insertAfter(L, L.head.next, 30);
        show("insert 30 after 20", L);
        deleteValue(L, 10);
        show("delete value 10", L);
        deleteValue(L, 40);
        show("delete value 40", L);
        System.out.println("delete value 99: " + (deleteValue(L, 99) ? "done" : "not found"));
        deleteAt(L, 1);
        show("delete index 1", L);
        deleteAt(L, 0);
        show("delete index 0", L);
    }
}
