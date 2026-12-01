import java.util.*;

public class Main {
    // The dry run: the maximum of every window of 3 in 6 1 4 4 2 7 3 5,
    // printing the deque (index:value, front first) after every index.
    public static void main(String[] args) {
        int[] a = {6, 1, 4, 4, 2, 7, 3, 5};
        int k = 3, n = a.length;
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        StringBuilder out = new StringBuilder("a = 6 1 4 4 2 7 3 5, k = 3\n");
        StringBuilder maxima = new StringBuilder("maxima:");
        for (int i = 0; i < n; i++) {
            StringBuilder line = new StringBuilder("i=" + i + " a=" + a[i] + ":");
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) {
                line.append(" pop back ").append(dq.peekLast()).append(":").append(a[dq.peekLast()]).append(";");
                dq.pollLast();
            }
            dq.offerLast(i);
            line.append(" push;");
            if (dq.peekFirst() <= i - k) {
                line.append(" pop front ").append(dq.peekFirst()).append(":").append(a[dq.peekFirst()]).append(" (left the window);");
                dq.pollFirst();
            }
            line.append(" deque");
            for (int j : dq) line.append(" ").append(j).append(":").append(a[j]);  // front to back
            if (i >= k - 1) {
                line.append(" -> max of ").append(i - k + 1).append("..").append(i).append(" = ").append(a[dq.peekFirst()]);
                maxima.append(" ").append(a[dq.peekFirst()]);
            }
            out.append(line).append("\n");
        }
        out.append(maxima).append("\n");
        System.out.print(out);
    }
}
