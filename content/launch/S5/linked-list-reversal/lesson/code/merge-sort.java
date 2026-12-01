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
        for (Node cur = head; cur != null; cur = cur.next) sb.append(cur.val).append(' ');
        return sb.append('|').toString();
    }

    // Merge two sorted lists by relinking their nodes. No new nodes.
    static Node mergeTwo(Node a, Node b) {
        Node dummy = new Node(0, null);
        Node tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { tail.next = a; a = a.next; }   // <= keeps equal values in order
            else                { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = (a != null) ? a : b;                         // one list is empty: hang the other
        return dummy.next;
    }

    // Merge sort on a list: cut at the FIRST middle, sort both halves, merge.
    static Node mergeSort(Node head) {
        if (head == null || head.next == null) return head;
        Node slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node right = slow.next;
        slow.next = null;                                        // cut into two lists
        return mergeTwo(mergeSort(head), mergeSort(right));
    }

    public static void main(String[] args) {
        Node m = mergeTwo(build(1, 4, 4, 9), build(2, 3, 4, 10, 12));
        System.out.println("merge: " + show(m));
        m = mergeTwo(null, build(5, 6));
        System.out.println("merge with empty: " + show(m));

        int[][] tests = {{5, 3, 8, 1, 9, 2, 7}, {2, 1}, {4, 4, 1, 4}, {}};
        for (int[] t : tests) System.out.println("sort: " + show(mergeSort(build(t))));
        // 200000 values from a simple formula, so the run is the same everywhere.
        int[] big = new int[200000];
        for (int i = 0; i < 200000; i++) big[i] = (int) ((i * 7919L) % 200003);
        Node s = mergeSort(build(big));
        boolean ok = true;
        long sum = 0;
        for (Node c = s; c != null; c = c.next) {
            if (c.next != null && c.val > c.next.val) ok = false;
            sum += c.val;
        }
        System.out.println("200000 values sorted: " + (ok ? "yes" : "no") + ", first " + s.val + ", sum " + sum);
    }
}
