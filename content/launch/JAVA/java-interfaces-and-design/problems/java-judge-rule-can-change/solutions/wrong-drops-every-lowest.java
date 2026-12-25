import java.io.*;
import java.util.*;

interface ScoreRule {
    int score(int[] points);
}

class SumAll implements ScoreRule {
    public int score(int[] points) {
        int sum = 0;
        for (int x : points) sum += x;
        return sum;
    }
}

class DropLowest implements ScoreRule {
    public int score(int[] points) {
        int sum = 0;
        int low = points[0];
        for (int x : points) {
            sum += x;
            low = Math.min(low, x);
        }
        int kept = 0;
        for (int x : points) if (x != low) kept += x;
        return kept;
    }
}

class TopTwice implements ScoreRule {
    public int score(int[] points) {
        int sum = 0;
        int high = points[0];
        for (int x : points) {
            sum += x;
            high = Math.max(high, x);
        }
        return sum + high;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ScoreRule rule = new SumAll();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("use")) {
                String name = in.next();
                if (name.equals("drop")) rule = new DropLowest();
                else if (name.equals("top")) rule = new TopTwice();
                else rule = new SumAll();
            } else {
                int[] points = new int[in.nextInt()];
                for (int i = 0; i < points.length; i++) points[i] = in.nextInt();
                int score = rule.score(points);
                out.append(score).append(' ').append(points[0]).append('\n');
            }
        }
        System.out.print(out);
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
