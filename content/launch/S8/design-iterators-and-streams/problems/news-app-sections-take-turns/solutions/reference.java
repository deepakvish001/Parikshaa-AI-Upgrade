import java.io.*;
import java.util.*;

public class Main {
    static class HomeFeed {
        private final int[][] lists;
        private final int[] at;
        private final boolean[] muted;
        private final ArrayDeque<Integer> turns = new ArrayDeque<>();
        HomeFeed(int[][] lists) {
            this.lists = lists;
            at = new int[lists.length];
            muted = new boolean[lists.length];
            for (int i = 0; i < lists.length; i++)
                if (lists[i].length > 0) turns.addLast(i);
        }
        int next() {
            while (!turns.isEmpty()) {
                int i = turns.pollFirst();
                if (muted[i]) continue;
                int story = lists[i][at[i]++];
                if (at[i] < lists[i].length) turns.addLast(i);
                return story;  // viz: show
            }
            return -1;
        }
        int mute(int s) {
            int i = s - 1;
            if (muted[i]) return 0;
            muted[i] = true;
            return lists[i].length - at[i];  // viz: hush
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int q = in.nextInt();
        int[][] lists = new int[k][];
        for (int i = 0; i < k; i++) {
            lists[i] = new int[in.nextInt()];
            for (int j = 0; j < lists[i].length; j++) lists[i][j] = in.nextInt();
        }
        HomeFeed feed = new HomeFeed(lists);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("mute")) out.append(feed.mute(in.nextInt()));
            else out.append(feed.next());
            out.append('\n');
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
