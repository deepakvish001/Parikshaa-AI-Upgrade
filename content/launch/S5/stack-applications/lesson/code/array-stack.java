public class Main {
    // A stack on a fixed array. sz is the number of items; the top is a[sz - 1].
    static class ArrayStack {
        int[] a;
        int sz = 0;
        ArrayStack(int cap) { a = new int[cap]; }
        boolean push(int x) {
            if (sz == a.length) return false;  // full: report it, do not write past the end
            a[sz++] = x;
            return true;
        }
        boolean isEmpty() { return sz == 0; }
        int top() { return a[sz - 1]; }        // call only when !isEmpty()
        void pop() { sz--; }                   // call only when !isEmpty()
    }

    // A stack on a growing array: when full, copy into an array twice as big.
    static class GrowStack {
        int[] a = new int[1];
        int sz = 0, copies = 0;
        void push(int x) {
            if (sz == a.length) {
                int[] b = new int[2 * a.length];
                for (int i = 0; i < sz; i++) b[i] = a[i];
                a = b;
                copies++;
            }
            a[sz++] = x;
        }
    }

    // A stack on a linked list: the top is the head, so push and pop touch only the head.
    static class LinkedStack {
        static class Node { int val; Node next; Node(int v, Node n) { val = v; next = n; } }
        Node head = null;
        void push(int x) { head = new Node(x, head); }
        boolean isEmpty() { return head == null; }
        int top() { return head.val; }
        void pop() { head = head.next; }
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        ArrayStack s = new ArrayStack(3);
        for (int x : new int[]{10, 20, 30, 40}) out.append("array push ").append(x).append(": ").append(s.push(x) ? "ok" : "full").append("\n");
        out.append("array pops:");
        while (!s.isEmpty()) { out.append(" ").append(s.top()); s.pop(); }
        out.append("\narray empty now: ").append(s.isEmpty() ? "yes" : "no").append("\n");

        LinkedStack l = new LinkedStack();
        for (int x : new int[]{1, 2, 3}) l.push(x);
        out.append("linked pops:");
        while (!l.isEmpty()) { out.append(" ").append(l.top()); l.pop(); }
        out.append("\n");

        GrowStack g = new GrowStack();
        for (int i = 0; i < 1000000; i++) g.push(i);
        out.append("grow: 1000000 pushes, capacity ").append(g.a.length).append(", ").append(g.copies).append(" copies\n");
        System.out.print(out);
    }
}
