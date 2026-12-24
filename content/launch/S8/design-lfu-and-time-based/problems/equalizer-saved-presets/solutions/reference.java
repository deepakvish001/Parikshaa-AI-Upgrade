import java.io.*;
import java.util.*;

public class Main {
    static class Equalizer {
        private final ArrayList<TreeMap<Integer, Integer>> history = new ArrayList<>();
        private final int[] now;
        private int saved = 0;

        Equalizer(int n) {
            now = new int[n + 1];
            for (int i = 0; i <= n; i++) history.add(null);
        }

        int moveSlider(int slider, int level) {
            if (history.get(slider) == null) history.set(slider, new TreeMap<>());
            history.get(slider).put(saved, level);
            int old = now[slider];
            now[slider] = level;
            return old;  // viz: move
        }

        int savePreset() {
            int number = saved++;  // viz: save
            return number;
        }

        int levelIn(int preset, int slider) {
            TreeMap<Integer, Integer> h = history.get(slider);
            Map.Entry<Integer, Integer> e = h == null ? null : h.floorEntry(preset);
            int found = e == null ? 0 : e.getValue();
            return found;  // viz: ask
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Equalizer eq = new Equalizer(in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("S")) out.append(eq.savePreset()).append('\n');
            else {
                int a = in.nextInt();
                int b = in.nextInt();
                out.append(op.equals("M") ? eq.moveSlider(a, b) : eq.levelIn(a, b)).append('\n');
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
