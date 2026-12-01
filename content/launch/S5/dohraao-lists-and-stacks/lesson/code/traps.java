import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v, Node n) { val = v; next = n; }
    }

    public static void main(String[] args) {
        Node head = null;
        for (int v : new int[]{40, 30, 20, 10}) head = new Node(v, head);   // 10 -> 20 -> 30 -> 40

        // Trap 1: a null check on every step, or p.next throws NullPointerException.
        Node p = head;
        int steps = 1;
        while (p != null && steps < 6) { p = p.next; steps++; }
        System.out.println("node 6: " + (p == null ? "none, the list ends first" : String.valueOf(p.val)));

        // Trap 2: pop() or peek() on an empty stack. Use ArrayDeque and check isEmpty().
        ArrayDeque<Integer> s = new ArrayDeque<>();
        System.out.println("top: " + (s.isEmpty() ? "empty, not read" : String.valueOf(s.peek())));

        // Trap 3: Integer == compares boxes. 1000 is outside the cache (-128..127).
        s.push(1000);
        s.push(1000);
        Integer a = s.pop();
        Integer b = s.pop();
        System.out.println("two tops 1000 and 1000: " + (a.equals(b) ? "equal" : "not equal"));

        // Trap 4: ArrayDeque refuses null: push(null) throws NullPointerException.
        ArrayDeque<Node> ptrs = new ArrayDeque<>();
        try {
            ptrs.push(null);
        } catch (NullPointerException e) {
            System.out.println("null not pushed, size " + ptrs.size());
        }

        // Trap 5: the old Stack class prints bottom to top; ArrayDeque prints top to bottom.
        Stack<Integer> old = new Stack<>();
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        for (int v = 1; v <= 3; v++) { old.push(v); dq.push(v); }
        System.out.println("bottom to top " + old + ", top to bottom " + dq);

        // Trap 6: in Java the garbage collector frees nodes once nothing points to them.
        int freed = 0;
        while (head != null) {
            head = head.next;
            freed++;
        }
        System.out.println("freed " + freed + " nodes, list is " + (head == null ? "empty" : "not empty"));
    }
}
