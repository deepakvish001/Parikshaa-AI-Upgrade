import java.util.*;

public class Main {
    // Our own random numbers, so the C++ and Java programs see the same arrays.
    static long seed = 2024;
    static int nextRand(int m) {
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    static long slowSteps = 0;

    // O(n^2): for each i, walk to the right until a bigger value appears.
    static int[] slowNext(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                slowSteps++;
                if (a[j] > a[i]) { ans[i] = a[j]; break; }
            }
        }
        return ans;
    }

    static long pushes = 0, pops = 0;

    // O(n): indices wait on the stack until a bigger value arrives.
    // From bottom to top, the values on the stack never go up.
    static int[] stackNext(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];  // indices, not values
        int top = 0;            // number of items on the stack
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] < a[i]) {
                ans[st[top - 1]] = a[i];  // a[i] is the first bigger value for that index
                top--;
                pops++;
            }
            st[top++] = i;
            pushes++;
        }
        return ans;  // indices still on the stack keep -1
    }

    static void print(StringBuilder out, String name, int[] v) {
        out.append(name);
        for (int x : v) out.append(" ").append(x);
        out.append("\n");
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        int[] a = {3, 8, 2, 6, 6, 9};
        print(out, "a:         ", a);
        print(out, "slow next: ", slowNext(a));
        print(out, "stack next:", stackNext(a));

        boolean same = true;
        for (int t = 0; t < 20; t++) {
            int[] r = new int[2000];
            for (int i = 0; i < r.length; i++) r[i] = nextRand(100);
            if (!Arrays.equals(slowNext(r), stackNext(r))) same = false;
        }
        out.append("20 random arrays of 2000 values: ").append(same ? "all answers equal" : "MISMATCH").append("\n");

        // The worst case for the double loop: values that only go down.
        int[] down = new int[10000];
        for (int i = 0; i < 10000; i++) down[i] = 10000 - i;
        slowSteps = 0; pushes = 0; pops = 0;
        slowNext(down);
        stackNext(down);
        out.append("falling array, n = 10000: slow steps = ").append(slowSteps)
           .append(", stack pushes = ").append(pushes).append(", pops = ").append(pops).append("\n");

        int n = 1000000;
        int[] big = new int[n];
        for (int i = 0; i < n; i++) big[i] = nextRand(1000);
        pushes = 0; pops = 0;
        stackNext(big);
        out.append("random array, n = ").append(n).append(": pushes = ").append(pushes).append(", pops = ").append(pops)
           .append(", pushes + pops <= 2n: ").append(pushes + pops <= 2L * n ? "yes" : "no").append("\n");
        System.out.print(out);
    }
}
