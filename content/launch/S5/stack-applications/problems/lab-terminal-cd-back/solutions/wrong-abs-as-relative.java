// WRONG: starts every path from the current folder, so "cd /home" from /lab goes to /lab/home.
import java.io.*;
import java.util.*;

public class Main {
    // Every folder on a path is a frame of a linked stack: frame k has a name and a parent frame.
    // Frame 0 is the root "/" and is its own parent. A directory is just the index of its top frame,
    // so cur and prev are two ints, and many directories share their lower frames.
    static ArrayList<String> name = new ArrayList<>(List.of(""));
    static int[] parent = new int[16];
    static int frames = 1;
    static int cur = 0, prev = 0;

    static void changeDir(String path) {
        if (path.equals("-")) {
            int t = cur; cur = prev; prev = t;
            return;
        }
        int node = cur;  // BUG: a path that starts with '/' should start from the root
        int i = 0, n = path.length();
        while (i <= n) {
            int j = path.indexOf('/', i);
            if (j < 0) j = n;
            String part = path.substring(i, j);
            i = j + 1;
            if (part.isEmpty() || part.equals(".")) continue;  // the empty part before a leading '/', or "stay here"
            if (part.equals("..")) {
                node = parent[node];  // the root is its own parent, so ".." at the root stays there
            } else {
                if (frames == parent.length) parent = Arrays.copyOf(parent, frames * 2);
                name.add(part);  // push a new frame on top of node
                parent[frames] = node;
                node = frames++;
            }
        }
        prev = cur; cur = node;
    }

    static String printDir() {
        ArrayList<String> parts = new ArrayList<>();
        for (int node = cur; node != 0; node = parent[node]) parts.add(name.get(node));
        StringBuilder path = new StringBuilder();
        for (int k = parts.size() - 1; k >= 0; k--) path.append('/').append(parts.get(k));
        if (path.length() == 0) path.append('/');
        return path.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String line = br.readLine();
            if (line.equals("pwd")) out.append(printDir()).append('\n');
            else changeDir(line.substring(3));
        }
        System.out.print(out);
    }
}
