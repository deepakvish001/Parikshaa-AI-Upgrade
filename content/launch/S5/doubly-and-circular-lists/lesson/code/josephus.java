import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    // Build the circle 1 -> 2 -> ... -> n -> back to 1. Return the LAST node.
    // From the last node, last.next is the first, so one reference gives both ends.
    static Node buildCircle(int n) {
        Node first = new Node(1);
        Node last = first;
        for (int v = 2; v <= n; v++) { last.next = new Node(v); last = last.next; }
        last.next = first;  // close the circle
        return last;
    }

    // Walk once around. There is no null, so stop when we come back to the start.
    static String walk(Node last) {
        StringBuilder s = new StringBuilder("circle:");
        Node p = last.next;
        do {
            s.append(" ").append(p.val);
            p = p.next;
        } while (p != last.next);
        return s + " (back to " + p.val + ")";
    }

    // Count k people starting from the current one; the k-th leaves. Repeat until one is left.
    // prev stays on the node BEFORE the current person, so removal is one link change.
    static int josephus(int n, int k, List<Integer> order) {
        Node prev = buildCircle(n);  // the last node: the one before person 1
        while (prev.next != prev) {  // more than one person left
            for (int step = 1; step < k; step++) prev = prev.next;
            Node out = prev.next;
            prev.next = out.next;    // unlink: the circle closes over the gap
            if (order != null) order.add(out.val);
        }
        return prev.val;
    }

    // The same answer from the known recurrence, with no list at all.
    static int formula(int n, int k) {
        int f = 0;                         // with 1 person, index 0 survives
        for (int i = 2; i <= n; i++) f = (f + k) % i;
        return f + 1;
    }

    public static void main(String[] args) {
        Node last = buildCircle(5);
        System.out.println(walk(last));
        System.out.println("last = " + last.val + ", last.next = " + last.next.val);

        int[][] tests = {{7, 3}, {5, 2}, {6, 1}, {1, 1}, {10, 4}};
        for (int[] t : tests) {
            List<Integer> order = new ArrayList<>();
            int s = josephus(t[0], t[1], order);
            StringBuilder sb = new StringBuilder("n = " + t[0] + ", k = " + t[1] + ": out");
            if (order.isEmpty()) sb.append(" (none)");
            for (int v : order) sb.append(" ").append(v);
            sb.append("; survivor ").append(s).append("; formula ").append(formula(t[0], t[1]));
            System.out.println(sb);
        }
        int big = josephus(100000, 2, null);
        System.out.println("n = 100000, k = 2: survivor " + big + "; formula " + formula(100000, 2));
        int big2 = josephus(20000, 50, null);
        System.out.println("n = 20000, k = 50: survivor " + big2 + "; formula " + formula(20000, 50));
    }
}
