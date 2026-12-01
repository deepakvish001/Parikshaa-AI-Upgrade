import java.util.*;

public class Main {
    // Heights of 8 buildings along a street, from left to right.
    // For each building we want four answers, all with one stack pass each.

    // Next greater to the right: indices wait until a taller building comes.
    static int[] nextGreater(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] < a[i]) ans[st[--top]] = i;
            st[top++] = i;
        }
        return ans;
    }

    // Next smaller to the right: the same loop with the comparison turned around.
    static int[] nextSmaller(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] > a[i]) ans[st[--top]] = i;
            st[top++] = i;
        }
        return ans;
    }

    // Previous greater to the left: throw away everything that is not greater,
    // and the top that is left is the answer for i.
    static int[] prevGreater(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] <= a[i]) top--;
            if (top > 0) ans[i] = st[top - 1];
            st[top++] = i;
        }
        return ans;
    }

    // Previous smaller to the left.
    static int[] prevSmaller(int[] a) {
        int n = a.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        int[] st = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] >= a[i]) top--;
            if (top > 0) ans[i] = st[top - 1];
            st[top++] = i;
        }
        return ans;
    }

    // The answers are indices; print the height there, or - when there is none.
    static void row(StringBuilder out, String name, int[] idx, int[] a) {
        out.append(name);
        for (int j : idx) {
            if (j < 0) out.append(" -");
            else out.append(" ").append(a[j]);
        }
        out.append("\n");
    }

    public static void main(String[] args) {
        StringBuilder out = new StringBuilder();
        int[] a = {4, 9, 2, 7, 7, 3, 8, 1};
        out.append("i            :");
        for (int i = 0; i < a.length; i++) out.append(" ").append(i);
        out.append("\n");
        out.append("height       :");
        for (int x : a) out.append(" ").append(x);
        out.append("\n");
        row(out, "next greater :", nextGreater(a), a);
        row(out, "next smaller :", nextSmaller(a), a);
        row(out, "prev greater :", prevGreater(a), a);
        row(out, "prev smaller :", prevSmaller(a), a);
        System.out.print(out);
    }
}
