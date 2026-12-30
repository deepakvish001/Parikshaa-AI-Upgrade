import java.io.*;
import java.util.*;

class Feed {
    Feed(int limit) {
        // TODO: the lists of the people and of the makers
    }

    void follow(String person, String maker) {
    }

    void unfollow(String person, String maker) {
    }

    int post(String maker, int pid) {
        return 0;
    }

    boolean delete(int pid) {
        return false;
    }

    List<Integer> page(String person, int before, int size) {
        return new ArrayList<>();
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        Feed feed = new Feed(num(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "follow" -> feed.follow(w[1], w[2]);
                case "unfollow" -> feed.unfollow(w[1], w[2]);
                case "post" -> out.append("post " + w[2] + " " + feed.post(w[1], num(w[2])) + "\n");
                case "delete" -> out.append("delete " + w[1] + (feed.delete(num(w[1])) ? " yes\n" : " no\n"));
                default -> {
                    List<Integer> ids = feed.page(w[1], num(w[2]), num(w[3]));
                    out.append(w[1]).append(ids.isEmpty() ? ": -" : ":");
                    for (int pid : ids) out.append(" ").append(pid);
                    out.append("\n");
                }
            }
        }
        System.out.print(out);
    }
}
