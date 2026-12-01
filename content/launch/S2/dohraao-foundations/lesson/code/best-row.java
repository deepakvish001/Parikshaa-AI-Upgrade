import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int r = Integer.parseInt(st.nextToken()), c = Integer.parseInt(st.nextToken());
        long[][] g = new long[r][c];
        for (int i = 0; i < r; i++) {
            st = new StringTokenizer(br.readLine());
            for (int j = 0; j < c; j++) g[i][j] = Long.parseLong(st.nextToken());
        }
        int best = 0;
        long bestSum = Long.MIN_VALUE;
        for (int i = 0; i < r; i++) {
            long s = 0;
            for (int j = 0; j < c; j++) s += g[i][j];
            if (s > bestSum) { bestSum = s; best = i; }   // strict >: the first row wins a tie
        }
        System.out.println("row " + (best + 1) + " sum " + bestSum);
    }
}
