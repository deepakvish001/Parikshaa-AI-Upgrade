import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses >= when it compares with the best line, so on a tie the LAST longest
    // line wins instead of the first one.
    static String buildReport(List<String> lines) {
        StringBuilder out = new StringBuilder();
        String best = "";
        for (String line : lines) {
            out.append(line.length()).append('\n');
            if (line.length() >= best.length()) best = line;
        }
        out.append(best).append('\n');
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        List<String> lines = new ArrayList<>();
        for (int k = 0; k < n; k++) {
            String line = br.readLine();
            lines.add(line == null ? "" : line);
        }
        System.out.print(buildReport(lines));
    }
}
