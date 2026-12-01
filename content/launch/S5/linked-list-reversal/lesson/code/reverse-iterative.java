public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val, Node next) { this.val = val; this.next = next; }
    }

    static Node build(int... a) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        for (int v : a) { tail.next = new Node(v, null); tail = tail.next; }
        return dummy.next;
    }

    static String show(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(" -> ");
        return sb.append("null").toString();
    }

    // The three-pointer dance: save next, flip one arrow, step forward.
    static Node reverseList(Node head) {
        Node prev = null;
        Node cur = head;
        while (cur != null) {
            Node next = cur.next;   // 1. save the rest of the list
            cur.next = prev;        // 2. flip this node's arrow
            prev = cur;             // 3. step prev forward
            cur = next;             // 4. step cur forward
        }
        return prev;                // prev is the old tail, the new head
    }

    public static void main(String[] args) {
        int[][] tests = {{}, {7}, {4, 9}, {1, 2, 3, 4, 5}};
        for (int[] t : tests) {
            Node head = build(t);
            System.out.println("before: " + show(head));
            head = reverseList(head);
            System.out.println("after:  " + show(head));
        }
        // Reversing twice gives the list back.
        Node head = build(10, 20, 30);
        head = reverseList(reverseList(head));
        System.out.println("twice:  " + show(head));
        // A long list: 100000 nodes, one pass, no extra memory.
        int[] big = new int[100000];
        for (int i = 0; i < big.length; i++) big[i] = i + 1;
        head = reverseList(build(big));
        Node last = head;
        while (last.next != null) last = last.next;
        System.out.println("100000 nodes: head " + head.val + ", tail " + last.val);
    }
}
