import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a BufferedReader, 1 StringBuilder printed once.
    // Times are "HH:MM" strings; turn each into a minute of the day, 0..1439.
    static StringBuilder sb = new StringBuilder();

    static void solve(int[] hall, String[] start, String[] end) {
        // TODO: append the number of clash blocks, each block "hall HH:MM HH:MM", then "hall busy"
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        int[] hall = new int[n];
        String[] start = new String[n], end = new String[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            hall[i] = Integer.parseInt(st.nextToken());
            start[i] = st.nextToken();
            end[i] = st.nextToken();
        }
        solve(hall, start, end);
        System.out.print(sb);
    }
}
