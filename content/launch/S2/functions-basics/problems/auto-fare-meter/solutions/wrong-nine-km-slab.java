import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts km 2 to 10 as the 15-rupee slab (9 km) when adding up the first 10 km,
    // so every ride longer than 10 km costs 15 too much.
    static long fare(long km) {
        if (km <= 2) return 30;
        if (km <= 10) return 30 + (km - 2) * 15;
        return 30 + 9 * 15 + (km - 10) * 12;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long km = Long.parseLong(br.readLine().trim());
            out.append(fare(km)).append('\n');
        }
        System.out.print(out);
    }
}
