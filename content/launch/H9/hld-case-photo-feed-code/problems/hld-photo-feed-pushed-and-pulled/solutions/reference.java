import java.io.*;
import java.util.*;

class Feed {
    private final int limit;
    private final Map<String, Set<String>> followers = new HashMap<>(); // maker -> people
    private final Map<String, Set<String>> following = new HashMap<>(); // person -> makers
    private final Map<String, List<Integer>> pushed = new HashMap<>(); // person -> ids, old to new
    private final Map<String, List<Integer>> kept = new HashMap<>(); // maker -> ids, old to new
    private final Map<Integer, String> makerOf = new HashMap<>(); // only for posts that are not deleted

    Feed(int limit) {
        this.limit = limit;
    }

    private static Set<String> names(Map<String, Set<String>> sets, String name) {
        return sets.computeIfAbsent(name, n -> new HashSet<>());
    }

    private static List<Integer> ids(Map<String, List<Integer>> lists, String name) {
        return lists.computeIfAbsent(name, n -> new ArrayList<>());
    }

    void follow(String person, String maker) {
        names(followers, maker).add(person);
        names(following, person).add(maker);
    }

    void unfollow(String person, String maker) {
        names(followers, maker).remove(person);
        names(following, person).remove(maker);
    }

    int post(String maker, int pid) {
        makerOf.put(pid, maker);
        Set<String> crowd = names(followers, maker);
        if (crowd.size() >= limit) {
            ids(kept, maker).add(pid);
            return 0;
        }
        for (String person : crowd) ids(pushed, person).add(pid);
        return crowd.size();
    }

    boolean delete(int pid) {
        return makerOf.remove(pid) != null;
    }

    List<Integer> page(String person, int before, int size) {
        Set<String> makers = names(following, person);
        List<List<Integer>> lists = new ArrayList<>(List.of(ids(pushed, person)));
        for (String maker : makers) lists.add(ids(kept, maker));
        List<Integer> found = new ArrayList<>();
        for (List<Integer> list : lists) {
            // No list can give more than size posts to the page.
            int taken = 0;
            for (int i = list.size() - 1; i >= 0 && taken < size; i--) {
                int pid = list.get(i);
                if ((before > 0 && pid >= before) || !makers.contains(makerOf.get(pid))) continue;
                found.add(pid);
                taken++;
            }
        }
        found.sort(Comparator.reverseOrder());
        return found.subList(0, Math.min(size, found.size()));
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
