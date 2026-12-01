import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayDeque as a stack: push, peek, pop, isEmpty, size. pop() returns the top.
        Deque<Integer> st = new ArrayDeque<>();
        for (int x : new int[]{10, 20, 30}) st.push(x);
        System.out.println("stack: top " + st.peek() + ", size " + st.size());
        StringBuilder sb = new StringBuilder("stack pops:");
        while (!st.isEmpty()) sb.append(" ").append(st.pop());
        System.out.println(sb);
        // On an empty deque, peek() returns null and pop() throws. Unboxing null throws too.
        Integer top = st.peek();
        System.out.println("top of empty stack: " + (top == null ? "none" : top.toString()));
        // int bad = st.peek();   // would throw NullPointerException here

        // An ArrayList used as a stack: add, get(size - 1), remove(size - 1). Iteration is bottom to top.
        ArrayList<Integer> v = new ArrayList<>();
        for (int x : new int[]{1, 2, 3}) v.add(x);
        sb = new StringBuilder("vector bottom to top:");
        for (int x : v) sb.append(" ").append(x);
        System.out.println(sb);
        int t = v.remove(v.size() - 1);
        System.out.println("vector popped " + t + ", now size " + v.size());

        // A stack of pairs, as used by the min-stack: int[]{value, min so far}.
        Deque<int[]> ps = new ArrayDeque<>();
        ps.push(new int[]{7, 7});
        ps.push(new int[]{4, Math.min(4, ps.peek()[1])});
        ps.push(new int[]{9, Math.min(9, ps.peek()[1])});
        System.out.println("pair stack: top value " + ps.peek()[0] + ", min " + ps.peek()[1]);
    }
}
