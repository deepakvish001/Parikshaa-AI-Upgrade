import java.util.*;

public class Main {
    // Worked example 1. A train logs its speed (km/h) once a minute.
    // For every 4 minutes in a row, find the top speed, the lowest speed and the spread.
    // Two deques of indices: maxDq keeps values falling from front to back,
    // minDq keeps values rising from front to back.
    public static void main(String[] args) {
        int[] speed = {52, 60, 58, 41, 47, 63, 63, 55, 39, 50};
        int k = 4, n = speed.length;
        ArrayDeque<Integer> maxDq = new ArrayDeque<>(), minDq = new ArrayDeque<>();
        int worstStart = 0, worstSpread = -1;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            while (!maxDq.isEmpty() && speed[maxDq.peekLast()] <= speed[i]) maxDq.pollLast();
            maxDq.offerLast(i);
            while (!minDq.isEmpty() && speed[minDq.peekLast()] >= speed[i]) minDq.pollLast();
            minDq.offerLast(i);
            if (maxDq.peekFirst() <= i - k) maxDq.pollFirst();  // pollFirst/pollLast: both ends
            if (minDq.peekFirst() <= i - k) minDq.pollFirst();
            if (i >= k - 1) {
                int hi = speed[maxDq.peekFirst()], lo = speed[minDq.peekFirst()];
                out.append("minutes ").append(i - k + 1).append("-").append(i).append(": top ").append(hi)
                   .append(", lowest ").append(lo).append(", spread ").append(hi - lo)
                   .append(" (deque sizes ").append(maxDq.size()).append(" and ").append(minDq.size()).append(")\n");
                if (hi - lo > worstSpread) {
                    worstSpread = hi - lo;
                    worstStart = i - k + 1;
                }
            }
        }
        out.append("most uneven stretch: minutes ").append(worstStart).append("-").append(worstStart + k - 1)
           .append(", spread ").append(worstSpread).append("\n");
        System.out.print(out);
    }
}
