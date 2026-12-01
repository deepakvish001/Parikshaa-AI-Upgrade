import java.util.*;

// The dry run program: 6 homework tasks, already in deadline order.
// Take each task; if the clock passes its deadline, undo the longest task taken.
// After every task, print the clock and the heap of hours, the largest first.
public class Main {
    // {hours, task number}: the longest on top, then the larger number, like a C++ pair max-heap
    static Comparator<int[]> LONGEST = (x, y) -> x[0] != y[0] ? Integer.compare(y[0], x[0]) : Integer.compare(y[1], x[1]);

    static String show(PriorityQueue<int[]> h) {
        PriorityQueue<int[]> c = new PriorityQueue<>(LONGEST);
        c.addAll(h);  // a copy
        StringBuilder s = new StringBuilder("[");
        while (!c.isEmpty()) { if (s.length() > 1) s.append(' '); s.append(c.poll()[0]); }
        return s.append(']').toString();
    }

    public static void main(String[] args) {
        int[][] task = {{4, 4}, {6, 2}, {6, 3}, {8, 3}, {9, 1}, {9, 2}};  // {deadline, hours}
        PriorityQueue<int[]> taken = new PriorityQueue<>(LONGEST);
        long clock = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < task.length; i++) {
            int d = task[i][0], t = task[i][1];
            taken.add(new int[]{t, i + 1});
            clock += t;
            out.append("H").append(i + 1).append(" (").append(t).append(" h, by hour ").append(d).append("): clock ").append(clock);
            if (clock > d) {
                int[] top = taken.poll();
                clock -= top[0];
                out.append(" > ").append(d).append(", undo H").append(top[1]).append(", clock ").append(clock);
            }
            out.append("; heap ").append(show(taken)).append("\n");
        }
        out.append("done: ").append(taken.size()).append(" tasks, last one ends at hour ").append(clock).append("\n");
        System.out.print(out);
    }
}
