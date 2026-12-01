public class Main {
    // Draw the recursion tree of T(n) = a*T(n/b) + n level by level, for n = 16.
    // Each level has a^i nodes of size n/b^i, and each node does work equal to its size.
    static void levels(String name, long a, long b, long n) {
        System.out.printf("%s  (a=%d, b=%d, f(n)=n)%n", name, a, b);
        long nodes = 1, size = n, total = 0;
        for (int i = 0; size >= 1; i++) {
            long work = nodes * size;
            total += work;
            System.out.printf("  level %d: %d nodes of size %d, work %d%n", i, nodes, size, work);
            nodes *= a;
            size /= b;
        }
        System.out.printf("  total %d%n", total);
    }

    public static void main(String[] args) {
        levels("merge sort", 2, 2, 16);         // every level the same: n per level
        levels("quickselect, lucky", 1, 2, 16); // shrinking levels: the top wins
        levels("four halves", 4, 2, 16);        // growing levels: the leaves win
    }
}
