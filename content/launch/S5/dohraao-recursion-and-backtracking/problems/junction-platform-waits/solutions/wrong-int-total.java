import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total wait is an int. When many trains queue up, the waits add up
    // past 2147483647 and the total wraps around.
    static int waited, total;

    static void platformWaits(int[] mainTimes, int[] branchTimes, int a, int b) {
        int n = mainTimes.length, m = branchTimes.length;
        int i = 0, j = 0, freeAt = 0;
        waited = 0;
        total = 0;
        while (i < n || j < m) {
            int arrive, dur;
            if (j == m || (i < n && mainTimes[i] <= branchTimes[j])) { arrive = mainTimes[i++]; dur = a; }
            else { arrive = branchTimes[j++]; dur = b; }
            int start = Math.max(arrive, freeAt);
            if (start > arrive) { waited++; total += start - arrive; }
            freeAt = start + dur;
        }
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int m = (int) st.nval;
        st.nextToken(); int a = (int) st.nval;
        st.nextToken(); int b = (int) st.nval;
        int[] mainTimes = new int[n], branchTimes = new int[m];
        for (int i = 0; i < n; i++) { st.nextToken(); mainTimes[i] = (int) st.nval; }
        for (int j = 0; j < m; j++) { st.nextToken(); branchTimes[j] = (int) st.nval; }
        platformWaits(mainTimes, branchTimes, a, b);
        System.out.println(waited + " " + total);
    }
}
