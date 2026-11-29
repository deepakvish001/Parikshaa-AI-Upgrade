import java.io.*;
import java.util.*;

public class Main {
    // Wrong: after the compaction it prints all n boxes, so the old values left behind w are printed too.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        int w = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] >= 0) {
                a[w] = a[i];
                w++;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(w).append('\n');
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
