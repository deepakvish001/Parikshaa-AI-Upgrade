import java.io.*;
import java.util.*;

public class Main {
    static class AttendanceSheet {
        private int day = 1, here = 0;
        private final HashMap<Integer, int[]> rows = new HashMap<>();  // id -> {day, minute}

        int punch(int id, int minute) {
            int[] row = rows.computeIfAbsent(id, x -> new int[2]);
            if (row[0] != day) {
                row[0] = day;
                row[1] = minute;
                here++;
            }
            return row[1];  // viz: punch
        }

        int when(int id) {
            int[] row = rows.get(id);
            int found = row != null && row[0] == day ? row[1] : -1;
            return found;  // viz: ask
        }

        int present() {
            return here;
        }

        void newDay() {
            day++;
            here = 0;  // viz: wipe
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        AttendanceSheet sheet = new AttendanceSheet();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("punch")) {
                int id = in.nextInt();
                out.append(sheet.punch(id, in.nextInt())).append('\n');
            } else if (op.equals("when")) out.append(sheet.when(in.nextInt())).append('\n');
            else if (op.equals("present")) out.append(sheet.present()).append('\n');
            else sheet.newDay();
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
