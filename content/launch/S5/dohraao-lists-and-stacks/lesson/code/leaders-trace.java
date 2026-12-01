import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v, Node n) { val = v; next = n; }
    }

    public static void main(String[] args) {
        // The list 5 -> 2 -> 13 -> 3 -> 8 -> 7, built from the back.
        Node head = null;
        for (int v : new int[]{7, 8, 3, 13, 2, 5}) head = new Node(v, head);

        ArrayList<Node> st = new ArrayList<>();   // the stack of leaders
        for (Node cur = head; cur != null; cur = cur.next) {
            while (!st.isEmpty() && st.get(st.size() - 1).val < cur.val) {
                System.out.println("pop " + st.get(st.size() - 1).val + " for " + cur.val);
                st.remove(st.size() - 1);
            }
            st.add(cur);
        }
        for (int i = 0; i + 1 < st.size(); i++) st.get(i).next = st.get(i + 1);
        st.get(st.size() - 1).next = null;
        head = st.get(0);

        StringBuilder sb = new StringBuilder("kept");
        for (Node p = head; p != null; p = p.next) sb.append(" ").append(p.val);
        System.out.println(sb);
    }
}
