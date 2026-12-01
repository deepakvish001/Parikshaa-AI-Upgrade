import java.util.*;

public class Main {
    // Scheduling: each customer goes to the counter that is free the earliest.
    // long[] = {free time, counter id}. Compare the time, then the id, with Long.compare.
    public static void main(String[] args) {
        int[] need = {7, 3, 5, 2, 6, 4, 1, 8};  // service minutes, in queue order
        int k = 3;
        PriorityQueue<long[]> freeAt = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        for (int c = 0; c < k; c++) freeAt.offer(new long[]{0, c});
        StringBuilder out = new StringBuilder();
        long last = 0;
        for (int i = 0; i < need.length; i++) {
            long[] top = freeAt.poll();
            long t = top[0], c = top[1];
            long end = t + need[i];
            out.append("customer ").append(i).append(" (").append(need[i]).append(" min): counter ").append(c)
               .append(", from ").append(t).append(" to ").append(end).append("\n");
            freeAt.offer(new long[]{end, c});
            last = Math.max(last, end);
        }
        out.append("all done at minute ").append(last).append("\n");

        // Same idea: how many rooms do these meetings need? Sort by start;
        // a min-heap holds the end times of rooms in use. Reuse the room that ends first.
        int[][] meet = {{9, 12}, {10, 11}, {11, 14}, {12, 15}, {13, 14}, {14, 16}};
        Arrays.sort(meet, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        PriorityQueue<Integer> ends = new PriorityQueue<>();
        int rooms = 0;
        for (int[] m : meet) {
            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();  // that room is free again
            ends.offer(m[1]);
            rooms = Math.max(rooms, ends.size());
        }
        out.append("rooms needed: ").append(rooms).append("\n");
        System.out.print(out);
    }
}
