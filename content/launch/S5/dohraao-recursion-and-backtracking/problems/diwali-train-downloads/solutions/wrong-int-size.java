import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long cap, need;
    static int[] s;
    static long[] f;

    // Wrong: the running size is an int. Three or more episodes of about 10^9 bytes
    // pass 2147483647 and wrap to a negative number, which looks "small enough",
    // so too-big sets are counted.
    static int countSets(int i, int size, long fun) {
        if (size > cap) return 0;
        if (i == n) return fun >= need ? 1 : 0;
        return countSets(i + 1, size + s[i], fun + f[i]) + countSets(i + 1, size, fun);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        cap = Long.parseLong(st.nextToken());
        need = Long.parseLong(st.nextToken());
        s = new int[n];
        f = new long[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) s[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) f[i] = Long.parseLong(st.nextToken());
        System.out.println(countSets(0, 0, 0));
    }
}
