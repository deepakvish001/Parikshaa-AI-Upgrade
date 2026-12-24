import java.io.*;
import java.util.*;

public class Main {
    static int[] lettersNeeded(String[] names, int[] tickets) {
        int n = names.length;
        Integer[] order = new Integer[n];
        int total = 1;
        for (int i = 0; i < n; i++) {
            order[i] = i;
            total += names[i].length();
        }
        Arrays.sort(order, (a, b) -> tickets[a] != tickets[b] ? tickets[b] - tickets[a] : names[a].compareTo(names[b]));
        int[][] nxt = new int[total][26];
        int[] owner = new int[total];
        owner[0] = order[0];
        int used = 1;
        for (int i : order) {
            int node = 0;
            for (int j = 0; j < names[i].length(); j++) {
                int c = names[i].charAt(j) - 'a';
                if (nxt[node][c] == 0) {
                    owner[used] = i;
                    nxt[node][c] = used++;
                }
                node = nxt[node][c];
            }
        }
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            int node = 0, typed = 0;
            while (owner[node] != i && typed < names[i].length()) {
                node = nxt[node][names[i].charAt(typed) - 'a'];
                typed++;
            }
            answer[i] = owner[node] == i ? typed : -1;  // viz: show
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        int[] tickets = new int[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            tickets[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : lettersNeeded(names, tickets)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
