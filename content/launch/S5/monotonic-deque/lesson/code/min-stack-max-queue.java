import java.util.*;

public class Main {
    // Worked example 2. Two small designs, every operation O(1) or amortized O(1).

    // A price board with undo. Each entry also stores the smallest price at or below it.
    // Two int arrays and a top counter: no boxing.
    static class MinStack {
        int[] price = new int[16], low = new int[16];
        int top = 0;
        void push(int x) {
            if (top == price.length) {
                price = Arrays.copyOf(price, top * 2);
                low = Arrays.copyOf(low, top * 2);
            }
            low[top] = top == 0 ? x : Math.min(x, low[top - 1]);
            price[top++] = x;
        }
        int pop() { return price[--top]; }
        int getMin() { return low[top - 1]; }
    }

    // Parcels on a belt: join at the back, leave at the front, ask for the heaviest.
    // Every parcel gets an id 0, 1, 2, ... in the order it joins. The deque keeps ids.
    static class MaxQueue {
        int[] weight = new int[16];
        int size = 0;   // ids 0 .. size-1 have joined
        int head = 0;   // id of the parcel at the front
        ArrayDeque<Integer> dq = new ArrayDeque<>();  // ids; weights fall from front to back
        void push(int w) {
            if (size == weight.length) weight = Arrays.copyOf(weight, size * 2);
            int id = size++;
            weight[id] = w;
            while (!dq.isEmpty() && weight[dq.peekLast()] <= w) dq.pollLast();
            dq.offerLast(id);
        }
        int pop() {
            if (dq.peekFirst() == head) dq.pollFirst();  // the heaviest is leaving
            return weight[head++];
        }
        int getMax() { return weight[dq.peekFirst()]; }
        boolean isEmpty() { return head == size; }
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        MinStack board = new MinStack();
        String[] ops1 = {"push 30", "push 25", "push 40", "min", "push 25", "pop", "min", "pop", "pop", "min"};
        out.append("price board (min-stack):");
        for (String op : ops1) {
            if (op.equals("pop")) out.append(" pop=").append(board.pop());
            else if (op.equals("min")) out.append(" min=").append(board.getMin());
            else board.push(Integer.parseInt(op.substring(5)));
        }
        out.append("\n");

        MaxQueue belt = new MaxQueue();
        String[] ops2 = {"push 4", "push 9", "push 2", "max", "push 9", "pop", "pop", "max",
                         "push 3", "pop", "max", "pop", "max", "pop", "max"};
        out.append("parcel belt (max-queue):");
        for (String op : ops2) {
            if (op.equals("pop")) out.append(" pop=").append(belt.pop());
            else if (op.equals("max")) {
                if (belt.isEmpty()) out.append(" max=EMPTY");
                else out.append(" max=").append(belt.getMax());
            } else belt.push(Integer.parseInt(op.substring(5)));
        }
        out.append("\n");

        // 1000000 parcels: push all, then pop all, asking for the maximum each time.
        MaxQueue big = new MaxQueue();
        long sum = 0;
        for (int i = 0; i < 1000000; i++) big.push((int) ((long) i * 7919 % 1000003));
        while (!big.isEmpty()) {
            sum += big.getMax();
            big.pop();
        }
        out.append("1000000 parcels: sum of the maximum before each pop = ").append(sum).append("\n");
        System.out.print(out);
    }
}
