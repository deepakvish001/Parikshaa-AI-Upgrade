import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares strings with ==. A token read from the input is a new String object,
    // so tok == "+" is always false, the operator goes to Long.parseLong, and that throws
    // NumberFormatException.
    static long evaluatePostfix(String[] tokens) {
        Deque<Long> st = new ArrayDeque<>();
        for (String tok : tokens) {
            if (tok == "+" || tok == "-" || tok == "*") {
                long b = st.pop();
                long a = st.pop();
                if (tok == "+") st.push(a + b);
                else if (tok == "-") st.push(a - b);
                else st.push(a * b);
            } else {
                st.push(Long.parseLong(tok));
            }
        }
        return st.peek();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int k = Integer.parseInt(br.readLine().trim());
            StringTokenizer st = new StringTokenizer(br.readLine());
            String[] tokens = new String[k];
            for (int i = 0; i < k; i++) tokens[i] = st.nextToken();
            out.append(evaluatePostfix(tokens)).append('\n');
        }
        System.out.print(out);
    }
}
