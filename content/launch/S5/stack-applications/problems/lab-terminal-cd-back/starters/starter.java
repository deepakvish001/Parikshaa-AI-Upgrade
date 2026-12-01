import java.io.*;
import java.util.*;

public class Main {
    // Keep the folders as frames of a linked stack: name and parent of each frame, frame 0 is the root.
    // A directory is the index of its top frame. Do not copy a whole path on every command.
    static ArrayList<String> name = new ArrayList<>(List.of(""));
    static ArrayList<Integer> parent = new ArrayList<>(List.of(0));
    static int cur = 0, prev = 0;

    // Apply "cd path". path is "-", "/", or names, "." and ".." joined by '/', maybe with a leading '/'.
    static void changeDir(String path) {
        // TODO: your code here
    }

    // Return the current directory as an absolute path, like "/" or "/home/ravi".
    static String printDir() {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        // read the input, solve, print (read whole lines: a path has no spaces, but "cd" and it do)
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next(). (For this problem, reading lines with br is easier.)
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
