import java.io.*;
import java.util.*;

public class Main {
    // Wrong: walks the shifts by start and counts EVERY shift that pushes the covered end
    // further. It never asks which of the shifts that could take over reaches farthest,
    // so a long shift that starts a little later is counted on top of shorter ones.
    static int fewestCameras(int[][] shifts, int T) {
        Arrays.sort(shifts, (x, y) -> Integer.compare(x[0], y[0]));
        int cur = 0, count = 0;
        for (int[] s : shifts) {
            if (cur >= T) break;
            if (s[0] > cur) return -1;
            if (s[1] > cur) {
                cur = s[1];
                count++;
            }
        }
        return cur >= T ? count : -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int T = (int) st.nval;
            int[][] shifts = new int[n][2];
            for (int k = 0; k < n; k++) {
                st.nextToken();
                shifts[k][0] = (int) st.nval;
                st.nextToken();
                shifts[k][1] = (int) st.nval;
            }
            out.append(fewestCameras(shifts, T)).append('\n');
        }
        System.out.print(out);
    }
}
