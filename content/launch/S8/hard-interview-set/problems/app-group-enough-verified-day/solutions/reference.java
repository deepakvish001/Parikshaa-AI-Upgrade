import java.io.*;
import java.util.*;

public class Main {
    static int firstAtLeast(List<Integer> list, int x) {
        int lo = 0, hi = list.size();
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (list.get(mid) < x) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    static int[] firstDays(int[] verified, int[][] friendships, int[][] questions) {
        int n = verified.length;
        int[] parent = new int[n + 1], joined = new int[n + 1], size = new int[n + 1];
        List<List<Integer>> days = new ArrayList<>(), counts = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
            days.add(new ArrayList<>(List.of(0)));
            counts.add(new ArrayList<>(List.of(i == 0 ? 0 : verified[i - 1])));
        }
        for (int day = 1; day <= friendships.length; day++) {
            int a = friendships[day - 1][0], b = friendships[day - 1][1];
            while (parent[a] != a) a = parent[a];
            while (parent[b] != b) b = parent[b];
            if (a == b) continue;
            if (size[a] < size[b]) {
                int hold = a;
                a = b;
                b = hold;
            }
            parent[b] = a;
            joined[b] = day;
            size[a] += size[b];
            int total = counts.get(a).get(counts.get(a).size() - 1) + counts.get(b).get(counts.get(b).size() - 1);
            days.get(a).add(day);
            counts.get(a).add(total);  // viz: join
        }
        int[] answers = new int[questions.length];
        for (int i = 0; i < questions.length; i++) {
            int x = questions[i][0], s = questions[i][1], since = 0;
            while (true) {
                int at = Math.max(firstAtLeast(counts.get(x), s), firstAtLeast(days.get(x), since));
                if (at < days.get(x).size()) {
                    answers[i] = days.get(x).get(at);
                    break;
                }
                if (parent[x] == x) {
                    answers[i] = -1;
                    break;
                }
                since = joined[x];
                x = parent[x];
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] verified = new int[n];
        for (int i = 0; i < n; i++) verified[i] = in.nextInt();
        int[][] friendships = new int[m][2], questions = new int[q][2];
        for (int[] f : friendships) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        for (int[] f : questions) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int day : firstDays(verified, friendships, questions)) out.append(day).append('\n');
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
