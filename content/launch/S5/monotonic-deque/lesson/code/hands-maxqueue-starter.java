import java.io.*;
import java.util.*;

public class Main {
    // A queue that also answers "what is the largest value in the queue?" in O(1) amortized.
    static class MaxQueue {
        int[] val = new int[16];
        int size = 0;  // items 0 .. size-1 have been pushed
        int head = 0;  // index of the item at the front
        ArrayDeque<Integer> dq = new ArrayDeque<>();  // item indices; values fall from front to back

        void push(int x) {
            // TODO: store x and keep dq falling (pollLast what x beats)
        }
        // Remove and return the front item, or null when the queue is empty.
        Integer pop() {
            // TODO: your code here
            return null;
        }
        // Return the largest item, or null when the queue is empty.
        Integer max() {
            // TODO: your code here
            return null;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        MaxQueue mq = new MaxQueue();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            String[] p = in.readLine().trim().split(" ");
            if (p[0].equals("push")) mq.push(Integer.parseInt(p[1]));
            else {
                Integer r = p[0].equals("pop") ? mq.pop() : mq.max();
                out.append(r == null ? "EMPTY" : String.valueOf(r)).append("\n");
            }
        }
        System.out.print(out);
    }
}
