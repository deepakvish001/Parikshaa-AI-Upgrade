import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes the first letter of the first name a capital but leaves the other letters
    // as they were typed, so "PRIYA" stays "PRIYA" instead of becoming "Priya".
    static String makeCard(String line) {
        StringTokenizer st = new StringTokenizer(line);
        String first = st.nextToken(), last = st.nextToken(), city = st.nextToken();
        String title = first.substring(0, 1).toUpperCase() + first.substring(1);
        return last.toUpperCase() + ", " + title + " (" + city + ")";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) out.append(makeCard(br.readLine())).append('\n');
        System.out.print(out);
    }
}
