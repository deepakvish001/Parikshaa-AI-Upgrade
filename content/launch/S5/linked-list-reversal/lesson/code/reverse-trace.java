public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static String name(Node p) { return p != null ? String.valueOf(p.val) : "null"; }

    public static void main(String[] args) {
        Node head = new Node(1, new Node(2, new Node(3, new Node(4, null))));
        System.out.println("list: 1 -> 2 -> 3 -> 4 -> null");

        Node prev = null;
        Node cur = head;
        System.out.println("start: prev = null, cur = 1");
        int round = 0;
        while (cur != null) {
            Node next = cur.next;   // save first
            cur.next = prev;        // flip
            prev = cur;
            cur = next;
            round++;
            System.out.println("round " + round + ": next = " + name(next) + ", " + prev.val + " -> "
                    + name(prev.next) + ", prev = " + name(prev) + ", cur = " + name(cur));
        }
        System.out.println("cur is null: stop. new head = prev = " + prev.val);
        StringBuilder sb = new StringBuilder("result:");
        for (Node p = prev; p != null; p = p.next) sb.append(" ").append(p.val).append(" ->");
        System.out.println(sb.append(" null"));
    }
}
