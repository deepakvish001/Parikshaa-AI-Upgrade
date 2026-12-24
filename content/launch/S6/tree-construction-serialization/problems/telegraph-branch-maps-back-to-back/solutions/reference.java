import java.io.*;
import java.util.*;

public class Main {
    // Return {complete maps, zeros still needed}.
    static int[] readMaps(int[] signal) {
        int maps = 0, need = 0;
        for (int x : signal) {
            if (need == 0) need = 1;
            need += x > 0 ? 1 : -1;  // viz: read
            if (need == 0) maps++;
        }
        return new int[] {maps, need};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] signal = new int[m];
        for (int i = 0; i < m; i++) signal[i] = in.nextInt();
        int[] answer = readMaps(signal);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
