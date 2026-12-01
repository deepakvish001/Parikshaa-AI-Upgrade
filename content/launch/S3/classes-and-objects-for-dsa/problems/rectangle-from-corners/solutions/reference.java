import java.io.*;

public class Main {
    // One rectangle. A record fits: four fields that never change, plus methods.
    // The fields are long so width() * height() is done in 64 bits (it can reach 10^18).
    record Rect(long x1, long y1, long x2, long y2) {
        long width() { return x2 - x1; }
        long height() { return y2 - y1; }
        long area() { return width() * height(); }
        long perimeter() { return 2 * (width() + height()); }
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
                c[j] = (long) in.nval;   // every corner is at most 10^9, exact in a double
            }
            Rect r = new Rect(c[0], c[1], c[2], c[3]);   // viz: make
            long area = r.area();                        // viz: area
            long per = r.perimeter();                    // viz: perimeter
            out.append(area).append(' ').append(per).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
