public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    // Build nodes 1..n. If pos >= 0, the last node points back to the node at index pos.
    static Node build(int n, int pos) {
        Node[] nodes = new Node[n];
        for (int i = 0; i < n; i++) nodes[i] = new Node(i + 1, null);
        for (int i = 0; i + 1 < n; i++) nodes[i].next = nodes[i + 1];
        if (pos >= 0) nodes[n - 1].next = nodes[pos];
        return nodes[0];
    }

    static int steps;

    // Phase 1: slow moves 1, fast moves 2. Returns the meeting node, or null if fast falls off.
    static Node meetingPoint(Node head) {
        Node slow = head, fast = head;
        steps = 0;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            steps++;
            if (slow == fast) return slow;
        }
        return null;
    }

    // Phase 2: one reference from head, one from the meeting node, both move 1. They meet at the start.
    static Node cycleStart(Node head, Node meet) {
        Node a = head, b = meet;
        while (a != b) { a = a.next; b = b.next; }
        return a;
    }

    // Phase 3: walk once around the cycle from any node on it.
    static int cycleLength(Node onCycle) {
        int len = 1;
        for (Node cur = onCycle.next; cur != onCycle; cur = cur.next) len++;
        return len;
    }

    static void report(String name, int n, int pos) {
        Node head = build(n, pos);
        Node meet = meetingPoint(head);
        StringBuilder sb = new StringBuilder(name).append(": ");
        if (meet == null) {
            sb.append("no cycle, fast fell off, steps = ").append(steps);
        } else {
            Node start = cycleStart(head, meet);
            sb.append("met at ").append(meet.val).append(", steps = ").append(steps)
              .append(", start = ").append(start.val)
              .append(", length = ").append(cycleLength(meet));
        }
        System.out.println(sb);
    }

    public static void main(String[] args) {
        report("1..5, no cycle", 5, -1);
        report("1..7, tail -> 4", 7, 3);
        report("1..6, tail -> 3", 6, 2);
        report("one node -> itself", 1, 0);
        report("1..10, tail -> 1", 10, 0);
    }
}
