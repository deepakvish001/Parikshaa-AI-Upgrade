import java.io.*;
import java.util.*;

public class Main {
    static int groupOf(char c) {
        if (c >= 'A' && c <= 'Z') return 0;
        if (c >= 'a' && c <= 'z') return 1;
        if (c >= '0' && c <= '9') return 2;
        return 3;
    }

    // Wrong: reads the text with a tokenizer, which stops at the first space,
    // so only the first word is counted and the spaces are never seen.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();
        int[] cnt = new int[4];
        for (int i = 0; i < s.length(); i++) cnt[groupOf(s.charAt(i))]++;
        System.out.println(cnt[0] + " " + cnt[1] + " " + cnt[2] + " " + cnt[3]);
    }
}
