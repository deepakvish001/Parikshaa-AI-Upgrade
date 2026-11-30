import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = br.readLine()) != null) {
            boolean[] seen = new boolean[26];
            for (char c : line.toCharArray()) {
                if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
                if (c >= 'a' && c <= 'z') seen[c - 'a'] = true;
            }
            int missing = 0;
            for (int i = 0; i < 26; i++)
                if (!seen[i]) missing++;
            if (missing == 0) System.out.println("YES");
            else System.out.println("NO, " + missing + " letters missing");
        }
    }
}
