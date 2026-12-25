import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] mx, cnt;

    static void put(int p, int value) {
        int i = size + p;
        mx[i] = value;
        cnt[i] = value == 0 ? 0 : 1;
        for (i /= 2; i > 0; i /= 2) {
            mx[i] = Math.max(mx[2 * i], mx[2 * i + 1]);
            cnt[i] = cnt[2 * i] + cnt[2 * i + 1];
        }
    }

    // Event i is kind[i] with value[i]. Return one string for each 'R' event.
    static List<String> dispatch(int[] seats, char[] kind, int[] value) {
        int total = seats.length + kind.length;
        size = 1;
        while (size < total) size *= 2;
        mx = new int[2 * size];
        cnt = new int[2 * size];
        int[] place = new int[total + 1];
        Arrays.fill(place, -1);
        int[] who = new int[size];
        int used = 0, number = 0;
        for (int s : seats) {
            place[++number] = used;
            who[used] = number;
            put(used++, s);
        }
        List<String> out = new ArrayList<>();
        for (int e = 0; e < kind.length; e++) {
            int x = value[e];
            if (kind[e] == 'J') {
                place[++number] = used;  // viz: join
                who[used] = number;
                put(used++, x);
            } else if (kind[e] == 'L') {
                if (x <= number && place[x] >= 0) {
                    put(place[x], 0);  // viz: leave
                    place[x] = -1;
                }
            } else if (mx[1] < x) {
                out.add("-1");  // viz: none
            } else {
                int i = 1, ahead = 0;
                while (i < size) {
                    i *= 2;
                    if (mx[i] < x) { ahead += cnt[i]; i++; }
                }
                int p = i - size, cab = who[p], s = mx[i];
                out.add(cab + " " + ahead);  // viz: take
                put(p, 0);
                place[cab] = used;
                who[used] = cab;
                put(used++, s);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] seats = new int[n];
        for (int i = 0; i < n; i++) seats[i] = in.nextInt();
        char[] kind = new char[q];
        int[] value = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next().charAt(0);
            value[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (String row : dispatch(seats, kind, value)) sb.append(row).append('\n');
        System.out.print(sb);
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
