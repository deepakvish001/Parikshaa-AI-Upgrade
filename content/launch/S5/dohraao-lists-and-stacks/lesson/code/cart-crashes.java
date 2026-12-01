import java.util.*;

public class Main {
    static long fights;

    // Carts on one rail. A positive value moves right, a negative value moves left;
    // the size is the absolute value. When a right-mover meets a left-mover, the
    // smaller one breaks; equal sizes both break. Carts moving the same way never meet.
    static int[] survivors(int[] carts) {
        int[] st = new int[carts.length];   // an int array used as a stack: no boxing
        int top = 0;
        for (int c : carts) {
            boolean alive = true;
            while (alive && c < 0 && top > 0 && st[top - 1] > 0) {
                fights++;
                if (st[top - 1] < -c) top--;                       // the one on top breaks
                else if (st[top - 1] == -c) { top--; alive = false; }
                else alive = false;                                 // the new cart breaks
            }
            if (alive) st[top++] = c;
        }
        return Arrays.copyOf(st, top);
    }

    static void show(int[] carts) {
        fights = 0;
        int[] r = survivors(carts);
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < carts.length; i++) sb.append(i > 0 ? " " : "").append(carts[i]);
        sb.append("] -> [");
        for (int i = 0; i < r.length; i++) sb.append(i > 0 ? " " : "").append(r[i]);
        sb.append("], meetings ").append(fights);
        System.out.println(sb);
    }

    public static void main(String[] args) {
        show(new int[]{5, 8, -6, 3, -3});
        show(new int[]{-2, -1, 4, 6});
        show(new int[]{2, 3, -10, 1});
        show(new int[]{7, -7});
        // 100000 carts: each cart is pushed once and popped at most once.
        int[] big = new int[100000];
        int x = 99;
        for (int i = 0; i < big.length; i++) {
            x = x * 1103515245 + 12345;
            int size = 1 + Integer.remainderUnsigned(x >>> 16, 1000);
            big[i] = ((x >>> 8) & 1) == 1 ? size : -size;
        }
        fights = 0;
        int[] r = survivors(big);
        long left = 0;
        for (int v : r) if (v < 0) left++;
        System.out.println("100000 carts: " + r.length + " survive (" + left + " moving left), " + fights + " meetings");
    }
}
