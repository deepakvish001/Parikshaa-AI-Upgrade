import java.io.*;
import java.util.*;

public class Main {
    // Read whole LINES with readLine(): a note's text has spaces, and only the line knows where it
    // ends. A blank line (empty or only spaces) is skipped and is not a command. For each name we
    // keep {count, total, best} as longs (a total reaches 2 * 10^14), so sum and max are O(1).
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        HashMap<String, long[]> stats = new HashMap<>();
        HashMap<String, String> notes = new HashMap<>();
        int m = Integer.parseInt(in.readLine().trim());
        int done = 0;
        String line;
        while (done < m && (line = in.readLine()) != null) {
            if (line.trim().isEmpty()) {
                continue;                                                      // viz: skip
            }
            done++;
            int sp = line.indexOf(' ');
            String cmd = line.substring(0, sp);
            if (cmd.equals("note")) {
                int sp2 = line.indexOf(' ', sp + 1);
                String name = line.substring(sp + 1, sp2);
                notes.put(name, line.substring(sp2 + 1));                      // viz: note
            } else if (cmd.equals("add")) {
                StringTokenizer st = new StringTokenizer(line.substring(sp + 1), " ");
                String name = st.nextToken();
                int k = Integer.parseInt(st.nextToken());
                long[] s = stats.computeIfAbsent(name, x -> new long[3]);
                for (int j = 0; j < k; j++) {
                    long a = Long.parseLong(st.nextToken());
                    if (s[0] == 0 || a > s[2]) s[2] = a;
                    s[0]++;
                    s[1] += a;
                }
                long total = s[1];                                             // viz: add
            } else if (cmd.equals("sum")) {
                long[] s = stats.get(line.substring(sp + 1));
                pw.println(s == null ? 0 : s[1]);                              // viz: sum
            } else if (cmd.equals("max")) {
                long[] s = stats.get(line.substring(sp + 1));
                pw.println(s == null || s[0] == 0 ? "EMPTY" : String.valueOf(s[2]));  // viz: max
            } else {
                pw.println(notes.getOrDefault(line.substring(sp + 1), "NO NOTE"));  // viz: show
            }
        }
        pw.flush();                       // without this flush the buffered answers are lost
    }
}
