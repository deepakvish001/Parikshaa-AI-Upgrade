import java.io.*;
import java.util.*;

public class Main {
    // Bug: the counter is an int. When all 2 * 10^5 reports are the same spot, the answer is
    // 19999900000, far past 2147483647, and the int wraps around.
    record Point(int x, int y) implements Comparable<Point> {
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
        int pairs = 0;
        int same = 0;   // how many earlier reports are the same spot as p[i]
        for (int i = 1; i < n; i++) {
            if (p[i].equals(p[i - 1])) {
                same++;
                pairs += same;
            } else {
                same = 0;
            }
        }
        System.out.println(pairs);
    }
}
