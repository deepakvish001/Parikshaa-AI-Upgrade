public class Main {
    // A dynamic array that doubles when full. We count the work instead of timing it.
    // One write per push, plus one copy for every item moved to the bigger block.
    public static void main(String[] args) {
        long[] sizes = {10, 100, 1000, 1000000};
        System.out.println("n       writes  copies   total    max one push");
        for (long n : sizes) {
            long cap = 1, size = 0, copies = 0, maxOne = 0;
            for (long i = 0; i < n; i++) {
                long cost = 1;             // writing the new item
                if (size == cap) {         // full: move everything to a block twice as big
                    copies += size;
                    cost += size;
                    cap *= 2;
                }
                size++;
                maxOne = Math.max(maxOne, cost);
            }
            long total = n + copies;
            System.out.printf("%-7d %-7d %-8d %-8d %d%n", n, n, copies, total, maxOne);
        }
        System.out.println("total is always below 3n");
    }
}
