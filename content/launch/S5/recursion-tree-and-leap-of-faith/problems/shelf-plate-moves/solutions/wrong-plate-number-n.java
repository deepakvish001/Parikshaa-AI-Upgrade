import java.io.*;
import java.util.*;

public class Main {
    static int plates;  // the n of the test

    // Wrong: every move prints the test's n (the field plates) as the plate number,
    // not the n of the current call. The shelves are right; the plate numbers are not.
    static int movePlates(int n, char src, char dst, char via, StringBuilder moves) {
        if (n == 1) {
            moves.append("plate ").append(plates).append(": ").append(src).append(" -> ").append(dst).append('\n');
            return 1;
        }
        int first = movePlates(n - 1, src, via, dst, moves);
        moves.append("plate ").append(plates).append(": ").append(src).append(" -> ").append(dst).append('\n');
        int second = movePlates(n - 1, via, dst, src, moves);
        return first + 1 + second;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            plates = Integer.parseInt(st.nextToken());
            char src = st.nextToken().charAt(0);
            char dst = st.nextToken().charAt(0);
            char via = (char) ('A' + 'B' + 'C' - src - dst);
            StringBuilder moves = new StringBuilder();
            int count = movePlates(plates, src, dst, via, moves);
            out.append(count).append('\n').append(moves);
        }
        System.out.print(out);
    }
}
