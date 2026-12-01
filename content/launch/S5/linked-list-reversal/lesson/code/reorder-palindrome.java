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

    static Node reverseList(Node head) {
        Node prev = null;
        while (head != null) { Node next = head.next; head.next = prev; prev = head; head = next; }
        return prev;
    }

    // The FIRST middle: on 6 nodes it is node 3, so the first half is never shorter.
    static Node firstMiddle(Node head) {
        Node slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }
        return slow;
    }

    // L0 -> Ln -> L1 -> Ln-1 -> ...  Middle, reverse the second half, then weave.
    static void reorder(Node head) {
        if (head == null || head.next == null) return;
        Node mid = firstMiddle(head);
        Node b = reverseList(mid.next);     // second half, back to front
        mid.next = null;                    // cut
        Node a = head;
        while (b != null) {                 // b is never longer than a
            Node an = a.next;
            Node bn = b.next;
            a.next = b;
            b.next = an;
            a = an;
            b = bn;
        }
    }

    // Palindrome in O(1) extra space: reverse the second half, compare, reverse it back.
    static boolean isPalindrome(Node head) {
        if (head == null || head.next == null) return true;
        Node mid = firstMiddle(head);
        Node back = reverseList(mid.next);
        boolean same = true;
        for (Node p = head, q = back; q != null; p = p.next, q = q.next)
            if (p.val != q.val) { same = false; break; }
        mid.next = reverseList(back);       // restore: the caller gets its list unchanged
        return same;
    }

    public static void main(String[] args) {
        for (int n : new int[]{1, 2, 5, 6}) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i + 1;
            Node head = build(a);
            reorder(head);
            System.out.println("reorder 1.." + n + ": " + show(head));
        }
        int[][] tests = {{1, 2, 3, 2, 1}, {4, 7, 7, 4}, {1, 2, 3, 1}, {5}, {8, 9}};
        for (int[] t : tests) {
            Node head = build(t);
            boolean p = isPalindrome(head);
            System.out.println(show(head) + " palindrome: " + (p ? "yes" : "no"));   // printed after the check
        }
    }
}
