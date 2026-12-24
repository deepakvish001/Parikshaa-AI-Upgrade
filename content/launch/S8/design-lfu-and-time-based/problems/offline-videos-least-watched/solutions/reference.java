import java.io.*;
import java.util.*;

public class Main {
    static class OfflineShelf {
        private final int slots;
        private int fewest = 0;
        private final HashMap<Integer, Integer> minutes = new HashMap<>();
        private final HashMap<Integer, Integer> uses = new HashMap<>();
        private final HashMap<Integer, LinkedHashSet<Integer>> group = new HashMap<>();

        OfflineShelf(int slots) {
            this.slots = slots;
        }

        private void bump(int video) {
            int c = uses.get(video);
            group.get(c).remove(video);
            if (group.get(c).isEmpty() && fewest == c) fewest = c + 1;
            uses.put(video, c + 1);
            group.computeIfAbsent(c + 1, k -> new LinkedHashSet<>()).add(video);
        }

        int download(int video, int minute) {
            int removed = -1;
            if (uses.containsKey(video)) {
                bump(video);
            } else {
                if (uses.size() == slots) {
                    Iterator<Integer> it = group.get(fewest).iterator();
                    removed = it.next();
                    it.remove();
                    uses.remove(removed);
                    minutes.remove(removed);
                }
                uses.put(video, 1);
                group.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(video);
                fewest = 1;
            }
            minutes.put(video, minute);  // viz: down
            return removed;
        }

        int resume(int video) {
            if (!uses.containsKey(video)) return -1;
            bump(video);
            return minutes.get(video);  // viz: res
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        OfflineShelf shelf = new OfflineShelf(in.nextInt());
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int video = in.nextInt();
            if (op.equals("D")) out.append(shelf.download(video, in.nextInt())).append('\n');
            else out.append(shelf.resume(video)).append('\n');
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
