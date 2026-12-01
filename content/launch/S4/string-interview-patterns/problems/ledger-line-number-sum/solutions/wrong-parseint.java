import java.io.*;
import java.util.*;

// Mistake: uses Integer.parseInt inside try/catch. A token like 3000000000 is a valid integer but
// does not fit in an int, so parseInt throws and the amount is skipped as if it were a word.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        StringTokenizer st = new StringTokenizer(line == null ? "" : line, " ");
        long count = 0, total = 0;
        while (st.hasMoreTokens()) {
            String tok = st.nextToken();
            try {
                int v = Integer.parseInt(tok);
                count++;
                total += v;
            } catch (NumberFormatException e) {
                // not a number
            }
        }
        System.out.println(count + " " + total);
    }
}
