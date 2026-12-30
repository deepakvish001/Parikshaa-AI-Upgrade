import java.io.*;
import java.util.*;

record Route(String prefix, List<String> methods, String service) {}

class Gateway {
    Gateway(List<Route> routes) {
        // TODO: keep the routes in a shape that is quick to ask
    }

    String answer(String method, String path) {
        return "404";
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        List<Route> routes = new ArrayList<>();
        List<String[]> asks = new ArrayList<>();
        while (q-- > 0) {
            String[] word = in.readLine().split(" ");
            if (word[0].equals("route")) routes.add(new Route(word[1], List.of(word[2].split(",")), word[3]));
            else asks.add(word);
        }
        Gateway gateway = new Gateway(routes);
        StringBuilder out = new StringBuilder();
        for (String[] ask : asks) out.append(gateway.answer(ask[1], ask[2])).append('\n');
        System.out.print(out);
    }
}
