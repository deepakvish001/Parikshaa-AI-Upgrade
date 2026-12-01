import java.io.*;
import java.util.*;

public class Main {
    // Reads lines, which is right, but treats every line as a command: it reads exactly m lines
    // and asks the StringTokenizer of each one for its first word. On a blank line there is no
    // word, and nextToken() throws NoSuchElementException.
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        HashMap<String, long[]> stats = new HashMap<>();
        HashMap<String, String> notes = new HashMap<>();
        int m = Integer.parseInt(in.readLine().trim());
        for (int i = 0; i < m; i++) {
            String line = in.readLine();
            StringTokenizer st = new StringTokenizer(line, " ");
            String cmd = st.nextToken();
            String name = st.nextToken();
            if (cmd.equals("note")) {
                notes.put(name, line.substring(line.indexOf(' ', 5) + 1));
            } else if (cmd.equals("add")) {
                int k = Integer.parseInt(st.nextToken());
                long[] s = stats.computeIfAbsent(name, x -> new long[3]);
                for (int j = 0; j < k; j++) {
                    long a = Long.parseLong(st.nextToken());
                    if (s[0] == 0 || a > s[2]) s[2] = a;
                    s[0]++;
                    s[1] += a;
                }
            } else if (cmd.equals("sum")) {
                long[] s = stats.get(name);
                pw.println(s == null ? 0 : s[1]);
            } else if (cmd.equals("max")) {
                long[] s = stats.get(name);
                pw.println(s == null || s[0] == 0 ? "EMPTY" : String.valueOf(s[2]));
            } else {
                pw.println(notes.getOrDefault(name, "NO NOTE"));
            }
        }
        pw.flush();
    }
}
