import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = Integer.parseInt(st.nextToken());
        // Mistake: this is not a copy. s and p are the same array, so sorting s sorts p too,
        // and every place then looks right.
        int[] s = p;
        Arrays.sort(s);
        int cnt = 0, first = 0, second = 0;
        for (int i = 0; i < n; i++) {
            if (p[i] != s[i]) {
                cnt++;
                if (cnt == 1) first = i + 1;
                if (cnt == 2) second = i + 1;
            }
        }
        if (cnt == 0) System.out.println("0 0");
        else if (cnt == 2) System.out.println(first + " " + second);
        else System.out.println("-1");
    }
}
