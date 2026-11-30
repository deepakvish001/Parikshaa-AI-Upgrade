public class Main {
    static long calls = 0;

    // Ways to walk from (r, c) to (0, 0) moving only up or left.
    static long paths(int r, int c) {
        calls++;
        if (r == 0 || c == 0) return 1;              // one straight line left
        return paths(r - 1, c) + paths(r, c - 1);    // trust both smaller grids
    }

    public static void main(String[] args) {
        System.out.println(paths(2, 2) + " " + calls);
        calls = 0;
        System.out.println(paths(10, 10) + " " + calls);
    }
}
