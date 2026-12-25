import java.io.*;
import java.util.*;

public class Main {
    static class AutoStand {
        int s, w, count;
        int[] stop, rides;
        long[] freeAt, money;

        AutoStand(int size, int wait, int[] stops) {
            s = size;
            w = wait;
            stop = stops.clone();
            rides = new int[stops.length];
            freeAt = new long[stops.length];
            money = new long[stops.length];
        }

        String book(long t, int start, int end) {
            if (start < 1 || start > s || end < 1 || end > s) return "BAD STOP";
            if (start == end) return "SAME STOP";
            int best = -1;
            long bestPickup = 0;
            for (int i = 0; i < stop.length; i++) {
                long pickup = Math.max(t, freeAt[i]) + (start - stop[i] + s) % s;  // viz: look
                if (pickup - t <= w && (best < 0 || pickup < bestPickup || (pickup == bestPickup && freeAt[i] < freeAt[best]))) {
                    best = i;
                    bestPickup = pickup;
                }
            }
            if (best < 0) return "NO AUTO";
            int ride = (end - start + s) % s;
            long fare = (long) ride * (start > end ? 15 : 10);
            count++;
            rides[best]++;
            money[best] += fare;
            freeAt[best] = bestPickup + ride;
            stop[best] = end;
            return "BOOKED " + count + " " + (best + 1) + " " + fare + " " + bestPickup;
        }

        String where(long t, int a) {
            if (a < 1 || a > stop.length) return "NO SUCH AUTO";
            if (freeAt[a - 1] > t) return "BUSY " + stop[a - 1] + " " + freeAt[a - 1];
            return "FREE " + stop[a - 1];
        }

        String earn(int a) {
            if (a < 1 || a > stop.length) return "NO SUCH AUTO";
            return rides[a - 1] + " " + money[a - 1];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int s = in.nextInt(), k = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        int[] stops = new int[k];
        for (int i = 0; i < k; i++) stops[i] = in.nextInt();
        AutoStand app = new AutoStand(s, w, stops);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("BOOK")) {
                long t = in.nextLong();
                int start = in.nextInt(), end = in.nextInt();
                out.append(app.book(t, start, end));
            } else if (command.equals("WHERE")) {
                long t = in.nextLong();
                out.append(app.where(t, in.nextInt()));
            } else {
                out.append(app.earn(in.nextInt()));
            }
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
