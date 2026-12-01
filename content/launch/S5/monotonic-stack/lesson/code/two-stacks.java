import java.util.*;

public class Main {
    static long seed = 4242;
    static int nextRand(int m) {
        seed = seed * 6364136223846793005L + 1442695040888963407L;
        return (int) ((seed >>> 33) % m);
    }

    // The same next-greater pass written twice: with the library stack,
    // and with a plain array plus a top counter. Both store indices.
    static long withLibrary(int[] a) {
        Deque<Integer> st = new ArrayDeque<>();  // every push boxes an int into an Integer
        long check = 0;
        for (int i = 0; i < a.length; i++) {
            while (!st.isEmpty() && a[st.peek()] < a[i]) {
                check += a[i];  // a[i] is the next greater value of a[st.peek()]
                st.pop();
            }
            st.push(i);
        }
        return check;
    }

    static long withArray(int[] a) {
        int[] st = new int[a.length];
        int top = 0;  // st[0..top-1] is the stack
        long check = 0;
        for (int i = 0; i < a.length; i++) {
            while (top > 0 && a[st[top - 1]] < a[i]) {
                check += a[i];
                top--;
            }
            st[top++] = i;
        }
        return check;
    }

    public static void main(String[] args) {
        int n = 1000000;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = nextRand(1000000);
        long x = withLibrary(a), y = withArray(a);
        StringBuilder out = new StringBuilder();
        out.append("n = ").append(n).append("\n");
        out.append("library stack: sum of answers = ").append(x).append("\n");
        out.append("array stack:   sum of answers = ").append(y).append("\n");
        out.append("same: ").append(x == y ? "yes" : "no").append("\n");
        System.out.print(out);
    }
}
