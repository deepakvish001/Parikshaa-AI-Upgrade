import java.io.*;
import java.util.*;

public class Main {
    // food[i] = {row, col}. Return the numbers to print, one a line.
    static String playSnake(int R, int C, int[][] food, String moves) {
        ArrayDeque<Integer> body = new ArrayDeque<>();
        body.addLast(0);
        boolean[] taken = new boolean[R * C];
        taken[0] = true;
        int r = 0, c = 0, score = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < moves.length(); i++) {
            char d = moves.charAt(i);
            if (d == 'D') r++;
            else if (d == 'U') r--;
            else if (d == 'R') c++;
            else c--;
            boolean eats = score < food.length && food[score][0] == r && food[score][1] == c;
            if (!eats) taken[body.pollFirst()] = false;
            if (r < 0 || r >= R || c < 0 || c >= C || taken[r * C + c]) {
                out.append(-1).append('\n');
                break;
            }
            body.addLast(r * C + c);  // viz: step
            taken[r * C + c] = true;
            if (eats) score++;
            out.append(score).append('\n');
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), f = in.nextInt(), m = in.nextInt();
        int[][] food = new int[f][2];
        for (int i = 0; i < f; i++) {
            food[i][0] = in.nextInt();
            food[i][1] = in.nextInt();
        }
        System.out.print(playSnake(R, C, food, in.next()));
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
