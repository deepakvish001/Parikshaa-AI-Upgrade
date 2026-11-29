import java.io.*;
import java.util.*;

public class Main {
    // The first 2 hours cost 20 in total; each further hour, or part of an hour, costs 15.
    static long parkingFee(long minutes) {
        if (minutes <= 120) return 20;
        long extra = minutes - 120;
        long hours = (extra + 59) / 60;
        return 20 + 15 * hours;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long minutes = Long.parseLong(br.readLine().trim());
        System.out.println(parkingFee(minutes));
    }
}
