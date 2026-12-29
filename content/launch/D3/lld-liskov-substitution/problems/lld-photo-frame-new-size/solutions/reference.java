import java.io.*;
import java.util.*;

interface Frame {
    int width();

    int height();

    int price();

    Frame withWidth(int w);

    Frame withHeight(int h);
}

class PhotoFrame implements Frame {
    private final int width, height;

    PhotoFrame(int width, int height) {
        this.width = width;
        this.height = height;
    }

    public int width() { return width; }

    public int height() { return height; }

    public int price() { return 6 * (width + height) + 20; }

    public Frame withWidth(int w) { return new PhotoFrame(w, height); }

    public Frame withHeight(int h) { return new PhotoFrame(width, h); }
}

class SquareFrame implements Frame {
    private final int side;

    SquareFrame(int side) { this.side = side; }

    public int width() { return side; }

    public int height() { return side; }

    public int price() { return 12 * side; }

    public Frame withWidth(int w) { return w == side ? this : new PhotoFrame(w, side); }

    public Frame withHeight(int h) { return h == side ? this : new PhotoFrame(side, h); }
}

// ---- The program around your classes. ----
public class Main {
    static String fit(Frame frame, int w, int h) {
        Frame fitted = frame.withWidth(w).withHeight(h);
        return fitted.width() == w && fitted.height() == h ? "" + fitted.price() : "broken";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Frame> frames = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String what = in.next(), name = in.next();
            switch (what) {
                case "photo" -> frames.put(name, new PhotoFrame(in.nextInt(), in.nextInt()));
                case "square" -> frames.put(name, new SquareFrame(in.nextInt()));
                case "wide" -> frames.put(name, frames.get(in.next()).withWidth(in.nextInt()));
                case "high" -> frames.put(name, frames.get(in.next()).withHeight(in.nextInt()));
                case "show" -> {
                    Frame f = frames.get(name);
                    out.append(f.width() + " " + f.height() + " " + f.price() + "\n");
                }
                default -> out.append(fit(frames.get(name), in.nextInt(), in.nextInt())).append('\n');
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
