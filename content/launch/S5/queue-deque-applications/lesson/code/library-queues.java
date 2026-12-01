import java.util.*;

public class Main {
    static class Job {
        final String name; final int pages;
        Job(String name, int pages) { this.name = name; this.pages = pages; }
    }

    public static void main(String[] args) {
        // Queue<Integer> on ArrayDeque: offer at the back, peek to look, poll to remove.
        Queue<Integer> q = new ArrayDeque<>();
        for (int x : new int[]{5, 6, 7}) q.offer(x);
        Deque<Integer> view = (Deque<Integer>) q;          // the back is visible through Deque
        System.out.println("queue front " + q.peek() + ", back " + view.peekLast() + ", size " + q.size());
        int first = q.poll();                              // poll returns the item it removes
        System.out.println("took " + first + ", now front " + q.peek());
        while (!q.isEmpty()) q.poll();
        System.out.println("empty: " + (q.isEmpty() ? "yes" : "no"));
        // On an empty queue: peek() and poll() give null; element() and remove() throw.

        // Deque<Integer>: both ends. There is no get(i).
        Deque<Integer> d = new ArrayDeque<>(List.of(20, 30));
        d.offerFirst(10);
        d.offerLast(40);
        Integer[] arr = d.toArray(new Integer[0]);          // copy to an array for index access
        System.out.println("deque d[0]=" + arr[0] + " d[2]=" + arr[2] + " size " + d.size());
        d.pollFirst();
        d.pollLast();
        System.out.println("after pop_front and pop_back: " + d.peekFirst() + " " + d.peekLast());

        // A queue of small records: (name, pages).
        Queue<Job> jobs = new ArrayDeque<>();
        jobs.offer(new Job("report", 4));
        jobs.offer(new Job("photo", 1));
        Job j = jobs.peek();
        System.out.println("next job " + j.name + " with " + j.pages + " pages");
    }
}
