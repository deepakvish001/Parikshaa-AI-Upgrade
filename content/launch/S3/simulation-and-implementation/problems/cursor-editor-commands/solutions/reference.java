import java.io.*;
import java.util.*;

public class Main {
    static int[] nxt, prv;

    // Put node x right after node a.
    static void linkAfter(int a, int x) {
        int b = nxt[a];
        prv[x] = a;
        nxt[x] = b;
        nxt[a] = x;
        prv[b] = x;
    }

    // Take node x out of the ring.
    static void unlink(int x) {
        int a = prv[x], b = nxt[x];
        nxt[a] = b;
        prv[b] = a;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        br.readLine();
        String keys = br.readLine().trim();
        int k = keys.length();
        nxt = new int[k + 1];
        prv = new int[k + 1];
        char[] ch = new char[k + 1];
        ch[0] = '^';
        int cur = 0, used = 0, size = 0;  // node 0 is the sentinel; cur is left of the cursor
        for (int i = 0; i < k; i++) {
            char key = keys.charAt(i);
            if (key >= 'a') {
                ch[++used] = key;
                linkAfter(cur, used);
                cur = used;
                size++;
            } else if (key == 'L') {
                if (cur != 0) cur = prv[cur];
            } else if (key == 'R') {
                if (nxt[cur] != 0) cur = nxt[cur];
            } else if (key == 'B') {
                if (cur != 0) {
                    unlink(cur);
                    cur = prv[cur];
                    size--;
                }
            } else if (key == 'D') {
                if (nxt[cur] != 0) {
                    unlink(nxt[cur]);
                    size--;
                }
            } else if (key == 'H') {
                cur = 0;
            } else {
                cur = prv[0];
            }
            char left = ch[cur];                                               // viz: key
        }
        StringBuilder text = new StringBuilder(size + 1);
        for (int x = nxt[0]; x != 0; x = nxt[x]) text.append(ch[x]);
        if (text.length() == 0) text.append("EMPTY");
        text.append('\n');                                                     // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(text);
        pw.flush();
    }
}
