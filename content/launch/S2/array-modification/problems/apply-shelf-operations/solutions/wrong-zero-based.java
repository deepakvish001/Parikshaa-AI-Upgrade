import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses p as a 0-based box number, but p counts from 1. Every insert lands one
    // box too far right and every delete removes the value after the right one.
    static int insertAt(int[] a, int size, int p, int x) {
        for (int i = size; i > p; i--) a[i] = a[i - 1];
        a[p] = x;
        return size + 1;
    }

    static int deleteAt(int[] a, int size, int p) {
        for (int i = p; i < size - 1; i++) a[i] = a[i + 1];
        return size - 1;
    }

    static void reverseShelf(int[] a, int size) {
        int left = 0, right = size - 1;
        while (left < right) {
            int t = a[left]; a[left] = a[right]; a[right] = t;
            left++;
            right--;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] a = new int[n + q];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int size = n;
        for (int t = 0; t < q; t++) {
            st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("I")) {
                int p = Integer.parseInt(st.nextToken()), x = Integer.parseInt(st.nextToken());
                size = insertAt(a, size, p, x);
            } else if (op.equals("D")) {
                size = deleteAt(a, size, Integer.parseInt(st.nextToken()));
            } else {
                reverseShelf(a, size);
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < size; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
