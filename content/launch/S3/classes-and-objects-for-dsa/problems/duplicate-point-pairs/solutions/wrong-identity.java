import java.io.*;
import java.util.*;

public class Main {
    // Bug: compares 2 points with ==. On objects, == asks "are these the same object?", and
    // every new Point(...) is a different object, so no 2 reports ever match: it prints 0.
    static class Point implements Comparable<Point> {
        final int x, y;

        Point(int x, int y) {
            this.x = x;
            this.y = y;
        }

        public int compareTo(Point o) {
            if (x != o.x) return Integer.compare(x, o.x);
            return Integer.compare(y, o.y);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Point[] p = new Point[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            p[i] = new Point(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        Arrays.sort(p);
        long pairs = 0;
        long same = 0;
        for (int i = 1; i < n; i++) {
            if (p[i] == p[i - 1]) {
                same++;
                pairs += same;
            } else {
                same = 0;
            }
        }
        System.out.println(pairs);
    }
}
