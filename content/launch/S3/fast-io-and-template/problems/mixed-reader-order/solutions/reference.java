import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        // 1 reader for everything: readLine() for whole lines, a StringTokenizer only for the numbers.
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        // long, not int: the total reaches 10^11.
        long total = 0, best = 0;
        for (int i = 0; i < n; i++) {
            long p = Long.parseLong(st.nextToken());
            total += p;
            best = Math.max(best, p);                                          // viz: point
        }
        // The name is the whole next line, spaces and all.
        String name = br.readLine();                                           // viz: name
        StringBuilder out = new StringBuilder();
        out.append(name).append('\n').append(total).append(' ').append(best).append('\n'); // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
