import java.io.*;

public class Main {
    // Bug: perimeter() mixes up the formulas and returns 2 * (width * height).
    record Rect(long x1, long y1, long x2, long y2) {
        long area() { return (x2 - x1) * (y2 - y1); }
        long perimeter() { return 2 * ((x2 - x1) * (y2 - y1)); }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long[] c = new long[4];
            for (int j = 0; j < 4; j++) {
                in.nextToken();
                c[j] = (long) in.nval;
            }
            Rect r = new Rect(c[0], c[1], c[2], c[3]);
            out.append(r.area()).append(' ').append(r.perimeter()).append('\n');
        }
        System.out.print(out);
    }
}
