import java.io.*;
import java.util.*;

public class Main {
    // words[i] is ADD, NEXT, FLIP or PLAY; x[i] is the song number where there is one.
    static List<Integer> jukebox(String[] words, int[] x) {
        ArrayDeque<Integer> songs = new ArrayDeque<>();
        boolean flipped = false;
        List<Integer> out = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            String kind = words[i];
            if (kind.equals("FLIP")) {  // viz: cmd
                flipped = !flipped;
            } else if (kind.equals("PLAY")) {
                if (songs.isEmpty()) out.add(-1);
                else if (flipped) out.add(songs.pollLast());
                else out.add(songs.pollFirst());
            } else if (kind.equals("ADD") != flipped) {
                songs.addLast(x[i]);
            } else {
                songs.addFirst(x[i]);
            }
        }
        out.add(songs.size());
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] words = new String[q];
        int[] x = new int[q];
        for (int i = 0; i < q; i++) {
            words[i] = in.next();
            if (words[i].equals("ADD") || words[i].equals("NEXT")) x[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int v : jukebox(words, x)) text.append(v).append('\n');
        System.out.print(text);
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
