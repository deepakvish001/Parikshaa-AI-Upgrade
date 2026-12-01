import java.io.*;
import java.util.*;

public class Main {
    // ref maps a variable name to the id of the box it points to; a name that is missing, or -1, is null.
    // vals[id] is the number inside box id. Boxes are only ever added, never copied.
    static HashMap<String, Integer> ref = new HashMap<>();
    static ArrayList<Long> vals = new ArrayList<>();

    static int boxOf(String name) {
        return ref.getOrDefault(name, -1);
    }

    static List<String> runScript(List<String> lines) {
        List<String> out = new ArrayList<>();
        for (String line : lines) {
            String[] p = line.trim().split(" ");
            if (p[0].equals("print")) {
                int box = boxOf(p[1]);
                out.add(box == -1 ? "null" : String.valueOf(vals.get(box)));  // viz: show
            } else if (p[0].equals("same")) {
                // Same box? Compare the arrows (box ids), never the numbers inside.
                out.add(boxOf(p[1]) == boxOf(p[2]) ? "YES" : "NO");  // viz: same
            } else if (p[0].endsWith(".val")) {
                // Change the box: every name that points to it sees the new number.
                vals.set(boxOf(p[0].substring(0, p[0].length() - 4)), Long.parseLong(p[2]));  // viz: write
            } else if (p[2].equals("new")) {
                // A brand-new box; only this one name moves to it.
                vals.add(Long.parseLong(p[3]));
                ref.put(p[0], vals.size() - 1);  // viz: new
            } else if (p[2].equals("null")) {
                ref.put(p[0], -1);  // viz: point
            } else {
                // Copy the arrow, not the box: both names now lead to one box.
                ref.put(p[0], boxOf(p[2]));  // viz: point
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(br.readLine().trim());
        List<String> lines = new ArrayList<>();
        for (int i = 0; i < m; i++) lines.add(br.readLine());
        StringBuilder sb = new StringBuilder();
        for (String s : runScript(lines)) sb.append(s).append('\n');
        System.out.print(sb);
    }
}
