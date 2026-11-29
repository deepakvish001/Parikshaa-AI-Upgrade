import java.io.*;
import java.util.*;

public class Main {
    // Bug: lets j run over the whole line, not only the positions after i. Then a pair
    // (bigger, smaller) is counted whichever order they stand in: it counts every
    // pair of different tokens, not only the out-of-order ones.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        long total = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (a[i] > a[j]) total++;
        System.out.print(total + "\n");
    }
}
