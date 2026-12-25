import java.io.*;
import java.util.*;

public class Main {
    // board has 6 numbers, row by row; 0 is the empty slot. Return the fewest slides, or -1.
    static int fewestSlides(int[] board) {
        StringBuilder first = new StringBuilder();
        for (int value : board) first.append(value);
        String start = first.toString();
        int[][] near = {{1, 3}, {0, 2, 4}, {1, 5}, {0, 4}, {1, 3, 5}, {2, 4}};
        HashMap<String, Integer> slides = new HashMap<>();
        slides.put(start, 0);
        List<String> order = new ArrayList<>();
        order.add(start);
        for (int head = 0; head < order.size(); head++) {
            String tray = order.get(head);
            if (tray.equals("123450")) return slides.get(tray);
            int z = tray.indexOf('0');
            for (int y : near[z]) {
                char[] cells = tray.toCharArray();
                cells[z] = cells[y];
                cells[y] = '0';
                String after = new String(cells);
                if (!slides.containsKey(after)) {
                    slides.put(after, slides.get(tray) + 1);  // viz: slide
                    order.add(after);
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] board = new int[6];
        for (int i = 0; i < 6; i++) board[i] = in.nextInt();
        System.out.println(fewestSlides(board));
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
