import java.io.*;
import java.util.*;

public class Main {
    // first index of list[from..to) that is not below value
    static int lower(int[] list, int from, int to, int value) {
        while (from < to) {
            int mid = (from + to) >>> 1;
            if (list[mid] < value) from = mid + 1;
            else to = mid;
        }
        return from;
    }

    // forward[i] is where phone i forwards (forward[0] is unused). Question i is (u[i], t[i]).
    static int[] sharedRings(int[] forward, int[] u, long[] t) {
        int n = forward.length - 1, q = u.length;
        int[] waiting = new int[n + 1], peeled = new int[n], size = new int[n + 1];
        for (int i = 1; i <= n; i++) waiting[forward[i]]++;
        int count = 0;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) peeled[count++] = i;
        for (int at = 0; at < count; at++) {
            int y = forward[peeled[at]];
            if (--waiting[y] == 0) peeled[count++] = y;
        }
        Arrays.fill(size, 1);
        int[] head = new int[n + 1], sibling = new int[n + 1];
        for (int at = 0; at < count; at++) {
            int x = peeled[at];
            size[forward[x]] += size[x];
            sibling[x] = head[forward[x]];
            head[forward[x]] = x;
        }
        int[] firstAsked = new int[n + 1], nextAsked = new int[q];
        Arrays.fill(firstAsked, -1);
        for (int i = 0; i < q; i++) {
            nextAsked[i] = firstAsked[u[i]];
            firstAsked[u[i]] = i;
        }
        int[] depth = new int[n + 1], key = new int[n + 1], tin = new int[n + 1], path = new int[n + 1];
        int[] nodeAt = new int[n], target = new int[q], stack = new int[n + 1], ring = new int[n];
        boolean[] done = new boolean[n + 1];
        int timer = 0, groups = 0;
        for (int start = 1; start <= n; start++) {
            if (waiting[start] == 0 || done[start]) continue;
            int length = 0;
            int walk = start;
            do {
                ring[length++] = walk;
                done[walk] = true;
                walk = forward[walk];
            } while (walk != start);
            for (int place = 0; place < length; place++) {
                int top = 0;
                stack[top++] = ring[place];
                while (top > 0) {
                    int x = stack[--top];
                    int d = depth[x];
                    tin[x] = timer;
                    nodeAt[timer++] = x;
                    path[d] = x;
                    key[x] = groups + ((place - d) % length + length) % length;  // viz: visit
                    for (int i = firstAsked[x]; i >= 0; i = nextAsked[i])
                        if (t[i] < d) target[i] = path[(int) (d - t[i])];
                    for (int c = head[x]; c != 0; c = sibling[c]) {
                        depth[c] = d + 1;
                        stack[top++] = c;
                    }
                }
            }
            groups += length;
        }
        // tin values by depth, then depths by phase, both as ranges of one array
        int[] levelStart = new int[n + 2], level = new int[n], sameStart = new int[n + 2], same = new int[n];
        for (int x = 1; x <= n; x++) {
            levelStart[depth[x] + 1]++;
            sameStart[key[x] + 1]++;
        }
        for (int i = 1; i <= n + 1; i++) {
            levelStart[i] += levelStart[i - 1];
            sameStart[i] += sameStart[i - 1];
        }
        int[] fill = levelStart.clone();
        for (int moment = 0; moment < n; moment++) level[fill[depth[nodeAt[moment]]]++] = moment;
        fill = sameStart.clone();
        for (int i = 0; i < n; i++) {
            int x = nodeAt[level[i]];
            same[fill[key[x]]++] = depth[x];
        }
        int[] answers = new int[q];
        for (int i = 0; i < q; i++) {
            int d = depth[u[i]], here;
            if (t[i] < d) {
                int v = target[i];
                here = lower(level, levelStart[d], levelStart[d + 1], tin[v] + size[v]) - lower(level, levelStart[d], levelStart[d + 1], tin[v]);
            } else {
                int k = key[u[i]];
                int limit = (int) Math.min(t[i], n);
                here = lower(same, sameStart[k], sameStart[k + 1], limit + 1) - sameStart[k];
            }
            answers[i] = here;  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] forward = new int[n + 1];
        for (int i = 1; i <= n; i++) forward[i] = in.nextInt();
        int[] u = new int[q];
        long[] t = new long[q];
        for (int i = 0; i < q; i++) {
            u[i] = in.nextInt();
            t[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : sharedRings(forward, u, t)) out.append(answer).append('\n');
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
