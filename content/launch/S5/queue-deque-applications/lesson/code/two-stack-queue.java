import java.util.*;

public class Main {
    // A queue made of two stacks. New items go on "in". Old items leave from "out".
    // Only when "out" is empty do we move everything from "in" to "out".
    // The move reverses the order, so the oldest item ends up on top of "out".
    static class TwoStackQueue {
        Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();  // used as stacks
        long moves = 0;         // how many items were moved from in to out, in total
        int lastMove = 0;       // how many the last front()/pop() call moved
        void push(int x) { in.push(x); }
        boolean isEmpty() { return in.isEmpty() && out.isEmpty(); }
        void refill() {
            lastMove = 0;
            if (!out.isEmpty()) return;               // never move while out still has items
            while (!in.isEmpty()) {
                out.push(in.pop());
                moves++; lastMove++;
            }
        }
        int front() { refill(); return out.peek(); }  // call only when not empty
        int pop() { refill(); return out.pop(); }
    }

    static long seed = 12345;
    static int rnd() { seed = (seed * 1103515245L + 12345L) % 2147483648L; return (int) (seed >> 8); }

    public static void main(String[] args) {
        TwoStackQueue q = new TwoStackQueue();
        for (int x : new int[]{1, 2, 3}) q.push(x);
        System.out.println("push 1 2 3");
        int x = q.pop();
        System.out.println("pop -> " + x + " (moved " + q.lastMove + ")");
        q.push(4); q.push(5);
        System.out.println("push 4 5");
        for (int k = 0; k < 4; k++) {
            x = q.pop();
            System.out.println("pop -> " + x + " (moved " + q.lastMove + ")");
        }

        // 200000 random operations, checked against ArrayDeque used as a queue.
        TwoStackQueue t = new TwoStackQueue();
        Queue<Integer> ref = new ArrayDeque<>();
        int ops = 200000, maxOneCall = 0, pushes = 0;
        boolean same = true;
        for (int i = 0; i < ops; i++) {
            if (ref.isEmpty() || rnd() % 3 != 0) {     // about two pushes for each pop
                int v = rnd() % 1000;
                t.push(v); ref.offer(v); pushes++;
            } else {
                int a = t.pop(), b = ref.poll();
                if (a != b) same = false;
                maxOneCall = Math.max(maxOneCall, t.lastMove);
            }
        }
        System.out.println("operations: " + ops + ", same as a plain queue: " + (same ? "yes" : "no"));
        System.out.println("pushes: " + pushes + ", total moves: " + t.moves);
        System.out.println("most moves in one pop: " + maxOneCall);
    }
}
