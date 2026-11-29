import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compacts the array correctly, but returns a.length (the old length) instead
    // of write, so the old boxes after the kept values are printed too.
    static int removeDuplicates(int[] a) {
        int write = 1;
        for (int read = 1; read < a.length; read++) {
            if (a[read] != a[write - 1]) {
                a[write] = a[read];
                write++;
            }
        }
        return a.length;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int m = removeDuplicates(a);
        StringBuilder out = new StringBuilder();
        out.append(m).append('\n');
        for (int i = 0; i < m; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
