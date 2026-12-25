import java.io.*;
import java.util.*;

public class Main {
    // The only tool you may use.
    static class MessQueue {
        private final ArrayDeque<Integer> items = new ArrayDeque<>();
        void push(int x) { items.addLast(x); }
        int pop() { return items.pollFirst(); }
        int front() { return items.peekFirst(); }
        int size() { return items.size(); }
    }

    static class MyStack {
        MessQueue q = new MessQueue();

        void push(int x) {
            // TODO: your code here
        }

        int pop() {
            // TODO: your code here
            return -1;
        }

        int top() {
            // TODO: your code here
            return -1;
        }

        boolean empty() {
            // TODO: your code here
            return true;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int count = in.nextInt();
        MyStack stack = new MyStack();
        StringBuilder out = new StringBuilder();
        while (count-- > 0) {
            String word = in.next();
            if (word.equals("push")) stack.push(in.nextInt());
            else if (word.equals("pop")) out.append(stack.pop()).append('\n');
            else if (word.equals("top")) out.append(stack.top()).append('\n');
            else out.append(stack.empty() ? "yes" : "no").append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
