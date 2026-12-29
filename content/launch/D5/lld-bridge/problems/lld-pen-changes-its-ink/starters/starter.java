import java.io.*;
import java.util.*;

interface Ink {
    int flow(int wanted);

    String colour();
}

class BottleInk implements Ink {
    BottleInk(String colour, int amount) {} // TODO

    public int flow(int wanted) { return 0; }

    public String colour() { return ""; }
}

class GelInk implements Ink {
    GelInk(String colour, int amount) {}

    public int flow(int wanted) { return 0; }

    public String colour() { return ""; }
}

class Pen {
    Pen(Ink ink) {}

    int write(String word) { return 0; }

    Ink change(Ink ink) { return ink; }

    List<String> page() { return new ArrayList<>(); }

    int used() { return 0; }
}

// ---- The program around your classes. ----
class MagicInk implements Ink {
    private int flows = 0;

    public int flow(int wanted) {
        flows++;
        return wanted;
    }

    public String colour() { return "magic" + flows; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Ink> inks = new HashMap<>();
        Map<String, Pen> pens = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), key = in.next();
            switch (name) {
                case "bottle" -> inks.put(key, new BottleInk(in.next(), in.nextInt()));
                case "gel" -> inks.put(key, new GelInk(in.next(), in.nextInt()));
                case "magic" -> inks.put(key, new MagicInk());
                case "pen" -> pens.put(key, new Pen(inks.get(in.next())));
                case "write" -> out.append(pens.get(key).write(in.next())).append('\n');
                case "change" -> {
                    Ink old = pens.get(key).change(inks.get(in.next()));
                    String found = "lost";
                    for (var e : inks.entrySet()) if (e.getValue() == old) found = e.getKey();
                    out.append(found).append('\n');
                }
                case "page" -> {
                    List<String> page = pens.get(key).page();
                    out.append(page.isEmpty() ? "-" : String.join(" ", page)).append('\n');
                    page.add("blot");
                }
                default -> out.append(pens.get(key).used()).append('\n');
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
