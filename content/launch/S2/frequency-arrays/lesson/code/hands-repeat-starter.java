import java.io.*;
import java.util.*;

public class Main {
    // Roll numbers should be 1..n; one appears twice. Return it.
    static int findRepeated(int[] a, int n) {
        // TODO: your code here (a count array of size n + 1 helps)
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
