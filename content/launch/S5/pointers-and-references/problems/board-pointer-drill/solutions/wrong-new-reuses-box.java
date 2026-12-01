import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "x = new V" reuses the box x already points to and just writes V into it.
    // But new makes a fresh box: other names that shared x's old box must keep the old number.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(br.readLine().trim());
        HashMap<String, Integer> ref = new HashMap<>();
        ArrayList<Long> vals = new ArrayList<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) {
            String[] p = br.readLine().trim().split(" ");
            if (p[0].equals("print")) {
                int b = ref.getOrDefault(p[1], -1);
                sb.append(b == -1 ? "null" : String.valueOf(vals.get(b))).append('\n');
            } else if (p[0].equals("same")) {
                sb.append(ref.getOrDefault(p[1], -1).equals(ref.getOrDefault(p[2], -1)) ? "YES" : "NO").append('\n');
            } else if (p[0].endsWith(".val")) {
                vals.set(ref.get(p[0].substring(0, p[0].length() - 4)), Long.parseLong(p[2]));
            } else if (p[2].equals("new")) {
                int b = ref.getOrDefault(p[0], -1);
                if (b != -1) {
                    vals.set(b, Long.parseLong(p[3]));
                } else {
                    vals.add(Long.parseLong(p[3]));
                    ref.put(p[0], vals.size() - 1);
                }
            } else if (p[2].equals("null")) {
                ref.put(p[0], -1);
            } else {
                ref.put(p[0], ref.getOrDefault(p[2], -1));
            }
        }
        System.out.print(sb);
    }
}
