import java.util.*;

public class Main {
    // Way 1: every entry stores its value and the minimum of the stack up to it.
    static class PairMinStack {
        Deque<int[]> st = new ArrayDeque<>();  // {value, min so far}
        void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }
        void pop() { st.pop(); }
        int top() { return st.peek()[0]; }
        int getMin() { return st.peek()[1]; }
        boolean isEmpty() { return st.isEmpty(); }
    }

    // Way 2: a main stack and a second stack that holds only the minimums.
    static class TwoStackMin {
        Deque<Integer> st = new ArrayDeque<>(), mins = new ArrayDeque<>();
        void push(int x) {
            st.push(x);
            if (mins.isEmpty() || x <= mins.peek()) mins.push(x);  // <=, not <: keep duplicates
        }
        void pop() {
            if (st.peek().equals(mins.peek())) mins.pop();  // equals: two Integer objects
            st.pop();
        }
        int top() { return st.peek(); }
        int getMin() { return mins.peek(); }
        boolean isEmpty() { return st.isEmpty(); }
    }

    public static void main(String[] args) {
        PairMinStack a = new PairMinStack();
        TwoStackMin b = new TwoStackMin();
        StringBuilder out = new StringBuilder();
        for (int x : new int[]{5, 3, 7, 3}) {
            a.push(x); b.push(x);
            out.append("push ").append(x).append(": min ").append(a.getMin()).append(" / ").append(b.getMin()).append("\n");
        }
        while (!a.isEmpty()) {
            int t = a.top();
            a.pop(); b.pop();
            if (a.isEmpty()) out.append("pop ").append(t).append(": stack empty\n");
            else out.append("pop ").append(t).append(": min ").append(a.getMin()).append(" / ").append(b.getMin()).append("\n");
        }

        // Random check against a slow minimum (a full scan), with our own generator so C++ and Java agree.
        long seed = 12345;
        int[] slow = new int[200000];
        int n = 0, bad = 0, maxSize = 0;
        for (int op = 0; op < 200000; op++) {
            seed = seed * 6364136223846793005L + 1442695040888963407L;
            int r = (int) (seed >>> 33);
            if (n == 0 || r % 2 == 0) {
                int x = r % 1000;
                a.push(x); b.push(x); slow[n++] = x;
            } else {
                a.pop(); b.pop(); n--;
            }
            maxSize = Math.max(maxSize, n);
            if (n > 0) {
                int m = Integer.MAX_VALUE;
                for (int i = 0; i < n; i++) m = Math.min(m, slow[i]);
                if (a.getMin() != m || b.getMin() != m || a.top() != slow[n - 1]) bad++;
            }
        }
        out.append("random check: 200000 ops, largest size ").append(maxSize).append(", ").append(bad).append(" wrong\n");
        System.out.print(out);
    }
}
