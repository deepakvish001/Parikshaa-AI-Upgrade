import java.io.*;
import java.util.*;

public class Main {
    static void reverseRange(int[] a, int left, int right) {
        while (left < right) {
            int t = a[left]; a[left] = a[right]; a[right] = t;
            left++;
            right--;
        }
    }

    // Wrong: the block end is always start + k - 1, never clamped to n - 1. When the last
    // block is shorter, right is past the end and Java throws ArrayIndexOutOfBoundsException.
    static void reverseBlocks(int[] a, int k) {
        int n = a.length;
        for (int start = 0; start < n; start += k) {
            reverseRange(a, start, start + k - 1);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        reverseBlocks(a, k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
