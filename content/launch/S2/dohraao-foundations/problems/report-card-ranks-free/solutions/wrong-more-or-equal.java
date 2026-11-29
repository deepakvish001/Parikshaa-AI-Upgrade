import java.io.*;
import java.util.*;

public class Main {
    // Wrong: rank = the number of students with more OR EQUAL marks.
    // With no ties this is right (it counts the student once), but two students
    // tied on 78 behind two others both get rank 4 instead of 3.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] marks = new int[n];
        int[] cnt = new int[102];
        for (int k = 0; k < n; k++) {
            marks[k] = Integer.parseInt(st.nextToken());
            cnt[marks[k]]++;
        }
        int[] atLeast = new int[102];
        for (int v = 100; v >= 0; v--) atLeast[v] = atLeast[v + 1] + cnt[v];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(atLeast[marks[k]]);
        }
        System.out.println(out);
    }
}
