import java.io.*;
import java.util.*;

class Site {
    Site(int opening) {
        // TODO: what the site must remember
    }

    void put(int no, int roll, String text, int start) {
    }

    void promise(int last, int until) {
    }

    String ask(int now, int roll) {
        return "origin";
    }
}

// ---- The program around your class: the office and the way to the sites. ----
record Written(int roll, String text, int start) {}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Site[] sites = new Site[Integer.parseInt(s[0])];
        for (int i = 0; i < sites.length; i++) sites[i] = new Site(Integer.parseInt(s[1]));
        List<Written> written = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int first = Integer.parseInt(w[1]);
            switch (w[0]) {
                case "write" -> written.add(new Written(first, w[2], Integer.parseInt(w[3])));
                case "bring" -> {
                    int no = Integer.parseInt(w[2]);
                    Written m = written.get(no - 1);
                    sites[first - 1].put(no, m.roll(), m.text(), m.start());
                }
                case "promise" -> sites[first - 1].promise(Integer.parseInt(w[2]), Integer.parseInt(w[3]));
                default -> out.append(sites[Integer.parseInt(w[2]) - 1].ask(first, Integer.parseInt(w[3]))).append('\n');
            }
        }
        System.out.print(out);
    }
}
