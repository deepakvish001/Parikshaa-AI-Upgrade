import java.io.*;
import java.util.*;

public class Main {
    // Wrong: deletes only from the longer word. It adds the boxes where the longer word has more
    // letters and ignores the boxes where the shorter word has more, so chai and chat gives 1, not 2.
    static int lettersToDelete(String a, String b) {
        if (a.length() < b.length()) {
            String tmp = a;
            a = b;
            b = tmp;
        }
        int[] cnt = new int[26];
        for (int i = 0; i < a.length(); i++) cnt[a.charAt(i) - 'a']++;
        for (int i = 0; i < b.length(); i++) cnt[b.charAt(i) - 'a']--;
        int total = 0;
        for (int k = 0; k < 26; k++) {
            if (cnt[k] > 0) total += cnt[k];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(lettersToDelete(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
