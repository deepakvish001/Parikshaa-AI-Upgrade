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

class LightButton implements Button {
    private final String label;
    private boolean on = false;

    LightButton(String label) { this.label = label; }

    public void press() { on = !on; }

    public String draw() { return on ? "[" + label + "*]" : "[" + label + "]"; }
}

class LightMenu implements Menu {
    private final List<String> items = new ArrayList<>();

    public void add(String item) { items.add(item); }

    public String draw() { return "[" + String.join("|", items) + "]"; }
}

class DarkButton implements Button {
    private final String label;
    private boolean on = false;

    DarkButton(String label) { this.label = label; }

    public void press() { on = !on; }

    public String draw() { return on ? "##" + label + "##" : "#" + label + "#"; }
}

class DarkMenu implements Menu {
    private final StringBuilder text = new StringBuilder("#");

    public void add(String item) { text.append(item).append('#'); }

    public String draw() { return text.toString(); }
}

class LightTheme implements Theme {
    public Button makeButton(String label) { return new LightButton(label); }

    public Menu makeMenu() { return new LightMenu(); }
}

class DarkTheme implements Theme {
    public Button makeButton(String label) { return new DarkButton(label); }

    public Menu makeMenu() { return new DarkMenu(); }
}

class Screen {
    private final Theme theme;
    private final List<java.util.function.Supplier<String>> drawings = new ArrayList<>();
    private final Map<String, Button> first = new HashMap<>();
    private Menu menu = null;

    Screen(Theme theme) { this.theme = theme; }

    void addButton(String label) {
        Button button = theme.makeButton(label);
        drawings.add(button::draw);
        first.putIfAbsent(label, button);
    }

    void addMenu() {
        menu = theme.makeMenu();
        drawings.add(menu::draw);
    }

    boolean addItem(String item) {
        if (menu == null) return false;
        menu.add(item);
        return true;
    }

    boolean press(String label) {
        Button button = first.get(label);
        if (button == null) return false;
        button.press();
        return true;
    }

    List<String> show() {
        List<String> texts = new ArrayList<>();
        for (var drawing : drawings) texts.add(drawing.get());
        return texts;
    }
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
