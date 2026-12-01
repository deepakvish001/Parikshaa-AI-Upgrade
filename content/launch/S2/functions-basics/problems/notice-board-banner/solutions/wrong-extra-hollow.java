import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();

    static void printFullRow(int w) {
        for (int i = 0; i < w; i++) out.append('#');
        out.append('\n');
    }

    static void printHollowRow(int w) {
        if (w == 1) {
            out.append("#\n");
            return;
        }
        out.append('#');
        for (int i = 0; i < w - 2; i++) out.append('.');
        out.append("#\n");
    }

    // Wrong: the middle loop runs h - 1 times instead of h - 2, so every box of height 2 or more gets one extra hollow row.
    static void printBox(int w, int h) {
        printFullRow(w);
        for (int row = 1; row < h; row++) printHollowRow(w);
        if (h >= 2) printFullRow(w);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int w = Integer.parseInt(st.nextToken()), h = Integer.parseInt(st.nextToken());
            printBox(w, h);
        }
        System.out.print(out);
    }
}
