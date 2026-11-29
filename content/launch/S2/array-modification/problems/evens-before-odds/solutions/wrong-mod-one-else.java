import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "if x % 2 == 1 it is odd, else it is even". In Java -3 % 2 is -1, so every
    // negative odd value goes into the even part.
    static int[] evensFirst(int[] a) {
        int n = a.length;
        int[] evens = new int[n], odds = new int[n];
        int e = 0, o = 0;
        for (int x : a) {
            if (x % 2 == 1) odds[o++] = x;
            else evens[e++] = x;
        }
        int[] b = new int[n];
        for (int i = 0; i < e; i++) b[i] = evens[i];
        for (int i = 0; i < o; i++) b[e + i] = odds[i];
        return b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int[] b = evensFirst(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(b[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
