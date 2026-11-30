import java.io.*;
import java.util.*;

public class Main {
    // Reads the lines correctly, but keeps the total in an int, because every single number fits
    // in an int. 3 payments of 10^9 make 3 * 10^9, which wraps to -1294967296.
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        HashMap<String, int[]> stats = new HashMap<>();
        HashMap<String, String> notes = new HashMap<>();
        int m = Integer.parseInt(in.readLine().trim());
        int done = 0;
        String line;
        while (done < m && (line = in.readLine()) != null) {
            if (line.trim().isEmpty()) continue;
            done++;
            int sp = line.indexOf(' ');
            String cmd = line.substring(0, sp);
            if (cmd.equals("note")) {
                int sp2 = line.indexOf(' ', sp + 1);
                notes.put(line.substring(sp + 1, sp2), line.substring(sp2 + 1));
            } else if (cmd.equals("add")) {
                StringTokenizer st = new StringTokenizer(line.substring(sp + 1), " ");
                String name = st.nextToken();
                int k = Integer.parseInt(st.nextToken());
                int[] s = stats.computeIfAbsent(name, x -> new int[3]);
                for (int j = 0; j < k; j++) {
                    int a = Integer.parseInt(st.nextToken());
                    if (s[0] == 0 || a > s[2]) s[2] = a;
                    s[0]++;
                    s[1] += a;
                }
            } else if (cmd.equals("sum")) {
                int[] s = stats.get(line.substring(sp + 1));
                pw.println(s == null ? 0 : s[1]);
            } else if (cmd.equals("max")) {
                int[] s = stats.get(line.substring(sp + 1));
                pw.println(s == null || s[0] == 0 ? "EMPTY" : String.valueOf(s[2]));
            } else {
                pw.println(notes.getOrDefault(line.substring(sp + 1), "NO NOTE"));
            }
        }
        pw.flush();
    }
}
