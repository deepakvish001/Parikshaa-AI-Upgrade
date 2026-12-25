import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String city = in.next();   // the city name is already read
        int temp = in.nextInt();   // the temperature is already read
        int hum = in.nextInt();   // the humidity is already read  // viz: read

        System.out.println("== " + city + " ==");  // viz: name
        System.out.println("Temp: " + temp + " C");  // viz: temp
        System.out.println("Humidity: " + hum + "%");  // viz: hum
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
