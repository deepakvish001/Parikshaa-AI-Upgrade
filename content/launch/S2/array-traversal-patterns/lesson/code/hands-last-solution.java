import java.io.*;
import java.util.*;

public class Main {
    // The last index of x in a, or -1.
    static int findLast(int[] a, int x) {
        for (int i = a.length - 1; i >= 0; i--)
            if (a[i] == x) return i;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int x = Integer.parseInt(br.readLine().trim());
        System.out.println(findLast(a, x));
    }
}
