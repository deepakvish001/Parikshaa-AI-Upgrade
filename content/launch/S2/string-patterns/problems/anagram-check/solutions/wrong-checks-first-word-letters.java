import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no length check, and after counting it looks only at the boxes of the letters of a.
    // A letter that is only in b (the c of "ab" and "abc") is never looked at, so the answer is YES.
    static boolean isAnagram(String a, String b) {
        int[] cnt = new int[26];
        for (int i = 0; i < a.length(); i++) cnt[a.charAt(i) - 'a']++;
        for (int i = 0; i < b.length(); i++) cnt[b.charAt(i) - 'a']--;
        for (int i = 0; i < a.length(); i++) {
            if (cnt[a.charAt(i) - 'a'] != 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String a = st.nextToken(), b = st.nextToken();
            out.append(isAnagram(a, b) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
