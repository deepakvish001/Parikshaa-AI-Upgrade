import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v) { val = v; }
    }

    static Node build(int[] a) {
        Node dummy = new Node(0);
        Node tail = dummy;
        for (int v : a) { tail.next = new Node(v); tail = tail.next; }
        return dummy.next;
    }

    static void print(Node head) {
        StringBuilder sb = new StringBuilder();
        for (Node p = head; p != null; p = p.next) sb.append(p.val).append(p.next != null ? " -> " : "");
        System.out.println(sb);
    }

    static int removed;

    // Remove every node that has a strictly bigger value somewhere after it.
    // The stack keeps the nodes that are still "leaders", in non-increasing order.
    static Node keepLeaders(Node head) {
        ArrayList<Node> st = new ArrayList<>();
        for (Node cur = head; cur != null; cur = cur.next) {
            while (!st.isEmpty() && st.get(st.size() - 1).val < cur.val) {
                st.remove(st.size() - 1);   // the garbage collector frees the node
                removed++;
            }
            st.add(cur);
        }
        for (int i = 0; i + 1 < st.size(); i++) st.get(i).next = st.get(i + 1);   // relink
        if (st.isEmpty()) return null;
        st.get(st.size() - 1).next = null;
        return st.get(0);
    }

    public static void main(String[] args) {
        int[][] tests = {{4, 9, 2, 6, 6, 1}, {1, 2, 3, 4}, {7, 5, 5, 3}};
        for (int[] t : tests) {
            removed = 0;
            Node h = keepLeaders(build(t));
            System.out.print("removed " + removed + ": ");
            print(h);
        }
        // 300000 nodes: every node is pushed once and popped at most once.
        int[] big = new int[300000];
        int x = 7;
        for (int i = 0; i < big.length; i++) {
            x = x * 1103515245 + 12345;
            big[i] = Integer.remainderUnsigned(x >>> 16, 1000000);
        }
        removed = 0;
        Node h = keepLeaders(build(big));
        int kept = 0;
        long sum = 0;
        for (Node p = h; p != null; p = p.next) { kept++; sum += p.val; }
        System.out.println("300000 nodes: kept " + kept + ", removed " + removed + ", sum " + sum);
    }
}
