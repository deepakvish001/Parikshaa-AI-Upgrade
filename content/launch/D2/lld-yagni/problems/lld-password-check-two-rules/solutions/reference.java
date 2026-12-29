import java.io.*;
import java.util.*;

class PasswordChecker {
    private final int least;

    PasswordChecker(int least) { this.least = least; }

    List<String> problems(String password) {
        List<String> found = new ArrayList<>();
        if (password.length() < least) found.add("short");
        if (password.chars().noneMatch(Character::isDigit)) found.add("no-digit");
        return found;
    }

    boolean isGood(String password) { return problems(password).isEmpty(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, PasswordChecker> pages = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next(), word = in.next();
            if (command.equals("page")) {
                pages.put(name, new PasswordChecker(Integer.parseInt(word)));
            } else if (command.equals("check")) {
                List<String> found = pages.get(name).problems(word);
                out.append(found.isEmpty() ? "-" : String.join(" ", found)).append('\n');
                found.add("seen");
            } else {
                out.append(pages.get(name).isGood(word) ? "yes\n" : "no\n");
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
