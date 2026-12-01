public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static String name(Node p, Node dummy) {
        if (p == null) return "null";
        if (p == dummy) return "dummy";
        return String.valueOf(p.val);
    }

    static void show(Node head) {
        StringBuilder sb = new StringBuilder("list: ");
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        sb.append("null");
        System.out.println(sb);
    }

    public static void main(String[] args) {
        // Build 1 -> 2 -> 3 -> 4 behind a dummy node.
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v : new int[]{1, 2, 3, 4}) { tail.next = new Node(v, null); tail = tail.next; }
        show(dummy.next);

        // Delete the node with value 3. prev walks one step behind cur.
        int x = 3;
        Node prev = dummy;
        Node cur = dummy.next;
        while (cur != null && cur.val != x) {
            System.out.println("prev = " + name(prev, dummy) + ", cur = " + name(cur, dummy) + ": keep going");
            prev = cur;
            cur = cur.next;
        }
        System.out.println("prev = " + name(prev, dummy) + ", cur = " + name(cur, dummy) + ": found " + x);
        if (cur != null) {
            prev.next = cur.next;                  // jump over cur
            System.out.println("prev->next = " + name(prev.next, dummy));
            cur = null;                            // Java: the GC frees the node
        }
        show(dummy.next);                          // the head is dummy.next
    }
}
