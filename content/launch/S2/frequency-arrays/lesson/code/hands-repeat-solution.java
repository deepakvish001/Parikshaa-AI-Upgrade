import java.io.*;
import java.util.*;

public class Main {
    // Roll numbers should be 1..n; one appears twice. Return it.
    static int findRepeated(int[] a, int n) {
        int[] cnt = new int[n + 1];
        for (int x : a) {
            cnt[x]++;
            if (cnt[x] == 2) return x;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        System.out.println(findRepeated(a, n));
    }
}
