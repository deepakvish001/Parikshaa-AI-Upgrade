import java.io.*;
import java.util.*;

class Sticky {
    /** Given to you: call score(user, server). */
    static long score(String user, String server) {
        long h = 0;
        for (char character : (user + "/" + server).toCharArray()) h = (h + character) * (h + character) % 1000003;
        return h;
    }

    Sticky() {
        // TODO: the servers that are up, and the known users
    }

    String visit(String user) {
        return null;
    }

    List<String> up(String server) {
        return List.of();
    }

    List<String> down(String server) {
        return List.of();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Sticky sticky = new Sticky();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("visit")) {
                String server = sticky.visit(word[1]);
                out.append(server == null ? "none" : server).append('\n');
            } else {
                List<String> moved = word[0].equals("up") ? sticky.up(word[1]) : sticky.down(word[1]);
                out.append("moved ").append(moved.isEmpty() ? "nobody" : String.join(" ", moved)).append('\n');
            }
        }
        System.out.print(out);
    }
}
