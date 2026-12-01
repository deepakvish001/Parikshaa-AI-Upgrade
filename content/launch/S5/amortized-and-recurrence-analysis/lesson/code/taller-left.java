public class Main {
    // For each building, find the nearest taller building on its left (a monotonic stack).
    // One step can pop many indices, but each index is pushed once and popped at most once.
    public static void main(String[] args) {
        int[] h = {6, 2, 3, 1, 4, 8, 5, 7, 2, 9};
        int n = h.length;
        int[] st = new int[n];       // indices, heights strictly falling from bottom to top
        int top = 0;
        long pushes = 0, pops = 0;
        for (int i = 0; i < n; i++) {
            int popsNow = 0;
            while (top > 0 && h[st[top - 1]] <= h[i]) { top--; pops++; popsNow++; }
            int left = top == 0 ? -1 : st[top - 1];
            st[top++] = i; pushes++;
            System.out.printf("i=%d h=%d taller-left=%d pops this step=%d%n", i, h[i], left, popsNow);
        }
        System.out.printf("n=%d pushes=%d pops=%d total=%d (at most 2n=%d)%n", n, pushes, pops, pushes + pops, 2 * n);
    }
}
