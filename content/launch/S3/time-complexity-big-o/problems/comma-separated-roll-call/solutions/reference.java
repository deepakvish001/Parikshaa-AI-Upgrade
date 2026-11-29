import java.io.*;

public class Main {
    // A String cannot change, so s += x copies the whole line every time. StringBuilder grows in place.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder line = new StringBuilder(8 * n + 8);
        for (int i = 1; i <= n; i++) {
            if (i > 1) line.append(", ");
            line.append(i);                    // viz: piece
        }
        line.append('\n');                     // viz: done
        System.out.print(line);
    }
}
