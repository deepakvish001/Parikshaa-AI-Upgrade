import java.io.*;
import java.util.*;

public class Main {
    // Bug: H and E are mixed up: H sends the cursor to the end of the text and E
    // to the start. Everything else is the correct linked list. On sample 3 the
    // word typed after H E goes to the front.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        br.readLine();
        String keys = br.readLine().trim();
        int k = keys.length();
        int[] nxt = new int[k + 1], prv = new int[k + 1];
        char[] ch = new char[k + 1];
        int cur = 0, used = 0;
        for (int i = 0; i < k; i++) {
            char key = keys.charAt(i);
            if (key >= 'a') {
                int x = ++used, b = nxt[cur];
                ch[x] = key;
                prv[x] = cur;
                nxt[x] = b;
                nxt[cur] = x;
                prv[b] = x;
                cur = x;
            } else if (key == 'L') {
                if (cur != 0) cur = prv[cur];
            } else if (key == 'R') {
                if (nxt[cur] != 0) cur = nxt[cur];
            } else if (key == 'B') {
                if (cur != 0) {
                    int a = prv[cur], b = nxt[cur];
                    nxt[a] = b;
                    prv[b] = a;
                    cur = a;
                }
            } else if (key == 'D') {
                int x = nxt[cur];
                if (x != 0) {
                    nxt[cur] = nxt[x];
                    prv[nxt[x]] = cur;
                }
            } else if (key == 'H') {
                cur = prv[0];
            } else {
                cur = 0;
            }
        }
        StringBuilder text = new StringBuilder();
        for (int x = nxt[0]; x != 0; x = nxt[x]) text.append(ch[x]);
        System.out.println(text.length() == 0 ? "EMPTY" : text.toString());
    }
}
