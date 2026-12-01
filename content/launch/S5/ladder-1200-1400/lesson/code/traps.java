import java.util.*;

public class Main {
    static class Node {
        int val;
        Node next;
        Node(int v, Node n) { val = v; next = n; }
    }

    static long sumTo(int n) { return n == 0 ? 0 : n + sumTo(n - 1); }   // deep: needs a big stack

    static void subsets(int[] a, int i, List<Integer> cur, List<List<Integer>> saved) {
        if (i == a.length) { saved.add(new ArrayList<>(cur)); return; }  // copy! saved.add(cur) shares one list
        subsets(a, i + 1, cur, saved);                                   // skip a[i]
        cur.add(a[i]);
        subsets(a, i + 1, cur, saved);                                   // pick a[i]
        cur.remove(cur.size() - 1);
    }

    static void run() {
        // Trap 1: check null before every .next. Ask for node 5 of a 3-node list.
        Node head = new Node(1, new Node(2, new Node(3, null)));
        Node p = head;
        for (int step = 1; step < 5 && p != null; step++) p = p.next;
        System.out.println("node 5: " + (p == null ? "none" : String.valueOf(p.val)));

        // Trap 2: use ArrayDeque, not Stack, and check isEmpty() before peek() or pop().
        ArrayDeque<Integer> s = new ArrayDeque<>();
        System.out.println("empty stack top: " + (s.isEmpty() ? "not read" : String.valueOf(s.peek())));

        // Trap 3: PriorityQueue is a MIN-heap by default. A max-heap needs reverseOrder().
        PriorityQueue<Integer> maxPq = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> minPq = new PriorityQueue<>();
        for (int x : new int[]{5, 1, 9}) { maxPq.add(x); minPq.add(x); }
        System.out.println("max-heap top " + maxPq.peek() + ", min-heap top " + minPq.peek());

        // Trap 4: a saved answer must be a copy, not the list you keep changing.
        List<List<Integer>> saved = new ArrayList<>();
        subsets(new int[]{1, 2}, 0, new ArrayList<>(), saved);
        StringBuilder sb = new StringBuilder("saved " + saved.size() + " subsets:");
        for (List<Integer> v : saved) sb.append(" ").append(v);
        System.out.println(sb);

        // Trap 5: deep recursion. The default Java stack may overflow at 100000 calls,
        // so main() runs this code in a Thread with a big stack.
        System.out.println("sum 1..100000 by recursion: " + sumTo(100000));
    }

    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(null, Main::run, "big-stack", 1L << 27);   // 128 MB stack
        t.start();
        t.join();
    }
}
