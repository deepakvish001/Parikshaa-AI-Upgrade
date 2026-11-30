import java.io.*;
import java.util.*;

public class Main {
    // Java has no next_permutation, so we write it. On a[0..n-1]:
    // 1. find the last i with a[i] < a[i + 1]; if there is none, this was the last order;
    // 2. find the last j with a[j] > a[i] and swap a[i], a[j];
    // 3. reverse a[i + 1..n-1], which was falling, so it becomes rising (the smallest tail).
    static boolean nextPermutation(String[] a) {
        int i = a.length - 2;
        while (i >= 0 && a[i].compareTo(a[i + 1]) >= 0) i--;
        if (i < 0) return false;
        int j = a.length - 1;
        while (a[j].compareTo(a[i]) <= 0) j--;
        String t = a[i];
        a[i] = a[j];
        a[j] = t;
        for (int l = i + 1, r = a.length - 1; l < r; l++, r--) {
            t = a[l];
            a[l] = a[r];
            a[r] = t;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        String[] names = new String[n];
        int k = 0;
        while (k < n) {
            String line = br.readLine();
            if (line == null) break;
            st = new StringTokenizer(line);
            while (st.hasMoreTokens() && k < n) names[k++] = st.nextToken();
        }
        Arrays.sort(names);                                                    // viz: sort
        StringBuilder out = new StringBuilder();
        int count = 0;
        do {
            count++;
            out.append(String.join(" ", names)).append('\n');                  // viz: order
        } while (nextPermutation(names));
        out.append(count).append('\n');                                        // viz: count
        System.out.print(out);
    }
}
