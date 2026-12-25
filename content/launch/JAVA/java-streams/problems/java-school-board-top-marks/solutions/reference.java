import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static List<Integer> topMarks(List<Integer> marks, int k) {
        return marks.stream()
                .sorted(Comparator.reverseOrder())
                .distinct()
                .limit(k)
                .collect(Collectors.toList());
    }

    static void print(List<Integer> row) {
        System.out.println(row.isEmpty() ? "NONE" : row.stream().map(String::valueOf).collect(Collectors.joining(" ")));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        List<Integer> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) marks.add(in.nextInt());
        print(topMarks(marks, k));
        print(marks);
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
