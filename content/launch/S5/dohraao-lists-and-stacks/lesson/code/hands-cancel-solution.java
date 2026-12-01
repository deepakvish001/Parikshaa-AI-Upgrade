import java.io.*;

public class Main {
    // A lower-case letter and the same letter in upper case cancel when they touch,
    // like 'b' and 'B'. Remove pairs until no pair touches. Use a StringBuilder as
    // the stack: its last char is the top.
    static String cancel(String s) {
        StringBuilder st = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            int len = st.length();
            if (len > 0) {
                char top = st.charAt(len - 1);   // a plain char: == compares values
                if (top != c && Character.toLowerCase(top) == Character.toLowerCase(c)) {
                    st.setLength(len - 1);       // pop
                    continue;
                }
            }
            st.append(c);                        // push
        }
        return st.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String s = in.readLine().trim();
        String r = cancel(s);
        System.out.println(r.isEmpty() ? "empty" : r);
    }
}
