import java.util.*;

public class Main {
    // A queue on a fixed array of n slots. front = index of the oldest item.
    // count = how many items are stored. The next free slot is (front + count) % n.
    static class RingQueue {
        int[] a;
        int n, front = 0, count = 0;
        RingQueue(int cap) { a = new int[cap]; n = cap; }
        boolean isEmpty() { return count == 0; }
        boolean isFull() { return count == n; }
        boolean push(int x) {
            if (isFull()) return false;        // refuse: no free slot
            a[(front + count) % n] = x;        // rear wraps round to slot 0
            count++;
            return true;
        }
        int pop() {                            // call only when not empty
            int out = a[front];
            front = (front + 1) % n;           // front wraps too
            count--;
            return out;
        }
        String show() {                        // items from oldest to newest
            StringBuilder s = new StringBuilder("[");
            for (int i = 0; i < count; i++) {
                if (i > 0) s.append(' ');
                s.append(a[(front + i) % n]);
            }
            return s.append(']').toString();
        }
    }

    public static void main(String[] args) {
        RingQueue q = new RingQueue(4);
        for (int x : new int[]{10, 20, 30, 40, 50})
            System.out.println("push " + x + (q.push(x) ? " ok   " : " FULL ") + q.show());
        for (int k = 0; k < 2; k++) {
            int v = q.pop();
            System.out.println("pop -> " + v + "    " + q.show() + "  front=" + q.front);
        }
        for (int x : new int[]{50, 60})
            System.out.println("push " + x + (q.push(x) ? " ok   " : " FULL ") + q.show()
                + "  stored in slot " + (q.front + q.count - 1) % q.n);
        StringBuilder raw = new StringBuilder("raw slots:");
        for (int x : q.a) raw.append(' ').append(x);
        System.out.println(raw);
        while (!q.isEmpty()) System.out.println("pop -> " + q.pop());
        System.out.println("pop on empty: " + (q.isEmpty() ? "EMPTY" : "got a value"));

        // 1000000 pushes and pops through only 4 slots: the indices keep wrapping.
        RingQueue r = new RingQueue(4);
        long sum = 0;
        for (int i = 1; i <= 1000000; i++) {
            if (r.isFull()) sum += r.pop();
            r.push(i);
        }
        while (!r.isEmpty()) sum += r.pop();
        System.out.println("sum of 1..1000000 through 4 slots = " + sum);
    }
}
