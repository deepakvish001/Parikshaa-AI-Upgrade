import java.io.*;
import java.util.*;

class Scene {
    private String title;
    private int total;

    Scene(String title) {
        this.title = title;
    }

    void rename(String title) {
        this.title = title;
    }

    class Take {
        private final int number;
        private final String seen = title;

        Take() {
            total++;
            number = total;
        }

        String slate() {
            return seen + "-" + number + "/" + total;
        }

        private Scene scene() {
            return Scene.this;
        }

        boolean sameScene(Take other) {
            return scene() == other.scene();
        }
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        Scene[] scenes = new Scene[n];
        for (int i = 0; i < n; i++) scenes[i] = new Scene(in.next());
        List<Scene.Take> takes = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("S")) {
                Scene s = scenes[in.nextInt() - 1];
                takes.add(s.new Take());
            } else if (op.equals("R")) {
                Scene s = scenes[in.nextInt() - 1];
                s.rename(in.next());
            } else if (op.equals("P")) {
                out.append(takes.get(in.nextInt() - 1).slate()).append('\n');
            } else {
                Scene.Take a = takes.get(in.nextInt() - 1);
                Scene.Take b = takes.get(in.nextInt() - 1);
                out.append(a.sameScene(b) ? "yes" : "no").append('\n');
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
