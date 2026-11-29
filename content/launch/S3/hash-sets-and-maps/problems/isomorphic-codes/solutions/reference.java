import java.io.*;
import java.util.*;

public class Main {
    // fwd: letter of s -> letter of t; back: letter of t -> letter of s.
    static boolean sameShape(String s, String t) {
        HashMap<Character, Character> fwd = new HashMap<>();
        HashMap<Character, Character> back = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char a = s.charAt(i), b = t.charAt(i);
            Character f = fwd.get(a);
            if (f != null && f.charValue() != b) return false;
            Character g = back.get(b);
            if (g != null && g.charValue() != a) return false;
            fwd.put(a, b);
            back.put(b, a);   // viz: link
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('a', 'z');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int q = Integer.parseInt(st.sval);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            st.nextToken();
            String s = st.sval;
            st.nextToken();
            String t = st.sval;
            out.append(sameShape(s, t) ? "YES" : "NO").append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
