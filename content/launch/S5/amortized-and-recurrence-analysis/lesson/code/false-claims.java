public class Main {
    // Two growth rules that look cheap but are not, counted by copies.
    // Part 1: grow by a fixed +4 instead of doubling.
    static long copiesFor(long n, boolean doubling) {
        long cap = 1, size = 0, copies = 0;
        for (long i = 0; i < n; i++) {
            if (size == cap) { copies += size; cap = doubling ? cap * 2 : cap + 4; }
            size++;
        }
        return copies;
    }

    // Part 2: start full at size 1024, then push, pop, push, pop ... 10 times each.
    // shrinkAt = 2 halves the block when size drops to cap/2; shrinkAt = 4 waits for cap/4.
    static long thrash(long shrinkAt) {
        long cap = 1024, size = 1024, copies = 0;
        for (int r = 0; r < 10; r++) {
            size++;                                        // push
            if (size > cap) { copies += size - 1; cap *= 2; }
            size--;                                        // pop
            if (size <= cap / shrinkAt) { copies += size; cap /= 2; }
        }
        return copies;
    }

    public static void main(String[] args) {
        for (long n : new long[]{1000, 10000, 100000})
            System.out.printf("n=%-6d copies with +4: %-10d copies with x2: %d%n", n, copiesFor(n, false), copiesFor(n, true));
        System.out.printf("20 ops at the edge, shrink at 1/2: %d copies%n", thrash(2));
        System.out.printf("20 ops at the edge, shrink at 1/4: %d copies%n", thrash(4));
    }
}
