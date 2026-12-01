import java.util.*;

public class Main {
    // Hostel Wi-Fi sessions: a student is online from minute s up to minute e, half-open [s, e).
    // Sweep the events in time order. Between two event times the count does not change,
    // so each gap [t, next t) is one flat piece of the timeline.
    public static void main(String[] args) {
        int[][] sessions = {{2, 9}, {4, 6}, {5, 12}, {11, 15}, {18, 20}, {6, 8}, {12, 13}};
        int[][] ev = new int[2 * sessions.length][];
        for (int i = 0; i < sessions.length; i++) {
            ev[2 * i] = new int[]{sessions[i][0], +1};
            ev[2 * i + 1] = new int[]{sessions[i][1], -1};
        }
        // time first; at the same time -1 (leave) before +1 (join)
        Arrays.sort(ev, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));

        StringBuilder out = new StringBuilder();
        int cur = 0, best = 0, bestFrom = 0, bestTo = 0, online = 0;
        for (int i = 0; i < ev.length; i++) {
            cur += ev[i][1];
            if (i + 1 < ev.length && ev[i + 1][0] == ev[i][0]) continue;  // finish this moment first
            if (i + 1 == ev.length) break;
            int from = ev[i][0], to = ev[i + 1][0];
            out.append("from ").append(from).append(" to ").append(to).append(": ").append(cur).append(" online\n");
            if (cur > 0) online += to - from;
            if (cur > best) {
                best = cur;
                bestFrom = from;
                bestTo = to;
            } else if (cur == best && from == bestTo) {
                bestTo = to;  // the peak goes on without a break
            }
        }
        out.append("peak ").append(best).append(" from ").append(bestFrom).append(" to ").append(bestTo).append("\n");
        out.append("someone online for ").append(online).append(" minutes\n");
        System.out.print(out);
    }
}
