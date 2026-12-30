import java.io.*;
import java.util.*;

/** A server and its number of points on the circle. */
record Server(String name, int points) {}

class Ring {
    /** The hash of the statement: a position from 0 to size - 1. */
    static int spot(String text, int size) {
        long h = 0;
        for (char c : text.toCharArray()) {
            h += c;
            h = h * h * h % size;
        }
        return (int) h;
    }

    Ring(int size, List<Server> servers) {
        // TODO: put the points of all servers on the circle
    }

    String owner(String key) {
        return "nobody";
    }

    int share(String name) {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int size = Integer.parseInt(s[0]), n = Integer.parseInt(s[1]);
        List<Server> servers = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String[] w = in.readLine().split(" ");
            servers.add(new Server(w[0], Integer.parseInt(w[1])));
        }
        Ring ring = new Ring(size, servers);
        StringBuilder out = new StringBuilder();
        for (int i = 1 + n; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("find")) out.append(w[1] + " " + ring.owner(w[1]) + "\n");
            else out.append(w[1] + " holds " + ring.share(w[1]) + "\n");
        }
        System.out.print(out);
    }
}
