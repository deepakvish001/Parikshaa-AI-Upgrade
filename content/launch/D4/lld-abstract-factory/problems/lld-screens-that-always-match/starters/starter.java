import java.io.*;
import java.util.*;

interface Button {
    void press();
    String draw();
}

interface Menu {
    void add(String item);
    String draw();
}

interface Theme {
    Button makeButton(String label);
    Menu makeMenu();
}

class LightTheme implements Theme {
    // TODO: also write the classes that the themes make
    public Button makeButton(String label) { return null; }

    public Menu makeMenu() { return null; }
}

class DarkTheme implements Theme {
    public Button makeButton(String label) { return null; }

    public Menu makeMenu() { return null; }
}

class Screen {
    Screen(Theme theme) {}

    void addButton(String label) {}

    void addMenu() {}

    boolean addItem(String item) { return false; }

    boolean press(String label) { return false; }

    List<String> show() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class PaperTheme implements Theme {
    int buttons = 0, menus = 0;

    public Button makeButton(String label) {
        buttons++;
        return new Button() {
            private int times = 0;
            public void press() { times++; }
            public String draw() { return "(" + label + (times % 2 == 1 ? "!)" : ")"); }
        };
    }

    public Menu makeMenu() {
        menus++;
        return new Menu() {
            private final List<String> items = new ArrayList<>();
            public void add(String item) { items.add(item); }
            public String draw() { return "(" + String.join(",", items) + ")"; }
        };
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        PaperTheme paper = new PaperTheme();
        Map<String, Theme> themes = Map.of("light", new LightTheme(), "dark", new DarkTheme(), "paper", paper);
        List<Screen> screens = new ArrayList<>();
        Screen screen = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "open" -> screens.add(screen = new Screen(themes.get(in.next())));
                case "use" -> screen = screens.get(in.nextInt() - 1);
                case "button" -> screen.addButton(in.next());
                case "menu" -> screen.addMenu();
                case "item" -> out.append(screen.addItem(in.next()) ? "yes\n" : "no\n");
                case "press" -> out.append(screen.press(in.next()) ? "yes\n" : "no\n");
                case "show" -> {
                    List<String> texts = screen.show();
                    out.append(texts.isEmpty() ? "-" : String.join(" ", texts)).append('\n');
                }
                default -> out.append(paper.buttons).append(' ').append(paper.menus).append('\n');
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
