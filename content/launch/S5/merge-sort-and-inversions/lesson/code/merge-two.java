import java.util.*;

public class Main {
    static int comparisons = 0;

    // Merge two sorted lists into one sorted list with two pointers.
    static int[] mergeTwo(int[] x, int[] y) {
        int[] out = new int[x.length + y.length];
        int i = 0, j = 0, k = 0;
        while (i < x.length && j < y.length) {
            comparisons++;
            if (x[i] <= y[j]) out[k++] = x[i++];   // tie: take from x first
            else out[k++] = y[j++];
        }
        while (i < x.length) out[k++] = x[i++];    // copy what is left
        while (j < y.length) out[k++] = y[j++];
        return out;
    }

    public static void main(String[] args) {
        int[] x = {1, 4, 4, 9, 12};
        int[] y = {2, 4, 6};
        int[] m = mergeTwo(x, y);
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < m.length; k++) sb.append(m[k]).append(k + 1 < m.length ? " " : "");
        System.out.println(sb);
        System.out.println("comparisons = " + comparisons);
    }
}
