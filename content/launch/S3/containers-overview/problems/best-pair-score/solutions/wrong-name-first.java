import java.io.*;
import java.util.*;

public class Main {
    // Bug: compares the names first and the scores only on equal names, like a pair<string, int>.
    // It picks the entry with the smallest name, not the one with the highest score.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String bestName = null;
        int bestScore = 0;
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            int score = Integer.parseInt(st.nextToken());
            int c = bestName == null ? -1 : name.compareTo(bestName);
            if (c < 0 || (c == 0 && score > bestScore)) {
                bestName = name;
                bestScore = score;
            }
        }
        System.out.println(bestName + " " + bestScore);
    }
}
