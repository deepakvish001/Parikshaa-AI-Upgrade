import java.io.*;
import java.util.*;

public class Main {
    // Wrong: thinks the last box is a[n]. The boxes are 0..n-1, so a[n] is outside the array
    // and Java throws ArrayIndexOutOfBoundsException on every input.
    static void swapEnds(int[] a) {
        int n = a.length;
        int temp = a[0];
        a[0] = a[n];
        a[n] = temp;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        swapEnds(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
