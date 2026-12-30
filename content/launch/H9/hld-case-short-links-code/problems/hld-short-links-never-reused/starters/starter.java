import java.io.*;
import java.util.*;

/** Where the random codes come from: draw(n) is the next one of n characters. */
interface Source {
    String draw(int n);
}

class Links {
    Links(Source source, int length) {
        // TODO: keep what you need
    }

    /** The code, or null when the name is refused. name is null when a code must be drawn. */
    String create(int now, String request, String target, int life, String name) {
        return null;
    }

    String open(int now, String typed) {
        return "unknown";
    }
}

// ---- The program around your class. ----
/** A fixed list of random codes: the same seed gives the same codes in every run. */
class RandomSource implements Source {
    private static final String ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ";
    private final int size;
    private long state;

    RandomSource(long seed, int size) {
        this.state = seed;
        this.size = size;
    }

    public String draw(int n) {
        StringBuilder code = new StringBuilder();
        while (n-- > 0) {
            state = (state * 1103515245 + 12345) % (1L << 31);
            code.append(ALPHABET.charAt((int) ((state >> 16) % size)));
        }
        return code.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Links links = new Links(new RandomSource(Long.parseLong(s[0]), Integer.parseInt(s[1])), Integer.parseInt(s[2]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("open")) {
                out.append(links.open(now, w[2])).append('\n');
            } else {
                String name = w[0].equals("name") ? w[5] : null;
                String code = links.create(now, w[2], w[3], Integer.parseInt(w[4]), name);
                out.append(code == null ? "taken" : code).append('\n');
            }
        }
        System.out.print(out);
    }
}
