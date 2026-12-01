import java.io.*;
import java.util.*;

public class Main {
    // Remove a[pos] by shifting the rest left. Return the new size.
    static int deleteAt(int[] a, int size, int pos) {
        for (int i = pos; i < size - 1; i++) a[i] = a[i + 1];
        return size - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), pos = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int size = deleteAt(a, n, pos);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < size; i++) out.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(out);
    }
}
