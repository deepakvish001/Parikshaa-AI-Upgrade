import java.io.*;
import java.util.*;

class ClassRegister {
    private final List<String> names = new ArrayList<>();

    boolean add(String name) {
        if (names.contains(name)) return false;
        names.add(name);
        return true;
    }

    boolean remove(String name) { return names.remove(name); }

    int rollNumber(String name) { return names.indexOf(name) + 1; }

    List<String> names() { return new ArrayList<>(names); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        ClassRegister register = new ClassRegister();
        List<String> mine = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "new" -> register = new ClassRegister();
                case "add" -> out.append(register.add(in.next()) ? "yes\n" : "no\n");
                case "remove" -> out.append(register.remove(in.next()) ? "yes\n" : "no\n");
                case "roll" -> out.append(register.rollNumber(in.next())).append('\n');
                case "write" -> mine.add(in.next());
                case "cut" -> { if (!mine.isEmpty()) mine.remove(0); }
                default -> {
                    if (name.equals("names")) mine = register.names();
                    out.append(mine.isEmpty() ? "-" : String.join(" ", mine)).append('\n');
                }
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
