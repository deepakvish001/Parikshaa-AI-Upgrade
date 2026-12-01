import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int t = Integer.parseInt(next());
        // No list.remove anywhere: the photos that stay are written into kept[0..size-1],
        // and kept[size - 1] is "the photo just before" the current one.
        int[] kept = new int[n];
        int size = 0;
        int gone = 0;
        for (int i = 0; i < n; i++) {
            int x = Integer.parseInt(next());
            if (x < t) {
                gone++;                                                        // viz: low
            } else if (size > 0 && kept[size - 1] == x) {
                gone++;                                                        // viz: repeat
            } else {
                kept[size++] = x;                                              // viz: keep
            }
        }
        StringBuilder sb = new StringBuilder();
        sb.append(size).append('\n');
        if (size == 0) sb.append("NONE");
        for (int i = 0; i < size; i++) {
            if (i > 0) sb.append(' ');
            sb.append(kept[i]);
        }
        sb.append('\n');
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        out.print(sb);
        out.flush();
    }
}
