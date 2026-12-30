import java.io.*;
import java.util.*;

record Route(String prefix, List<String> methods, String service) {}

class Gateway {
    /** The parts of a prefix -> its methods in alphabetical order, each with its service. */
    private final Map<List<String>, TreeMap<String, String>> table = new HashMap<>();

    Gateway(List<Route> routes) {
        for (Route route : routes) {
            Map<String, String> here = table.computeIfAbsent(parts(route.prefix()), key -> new TreeMap<>());
            for (String method : route.methods()) here.put(method, route.service());
        }
    }

    private static List<String> parts(String path) {
        List<String> parts = new ArrayList<>(List.of(path.split("\\?", 2)[0].split("/")));
        parts.removeIf(String::isEmpty);
        return parts;
    }

    String answer(String method, String path) {
        List<String> parts = parts(path);
        for (int length = parts.size(); length >= 0; length--) {
            TreeMap<String, String> here = table.get(parts.subList(0, length));
            if (here == null) continue;
            // The longest prefix is found: it alone decides about the method.
            if (here.containsKey(method)) return "to " + here.get(method);
            return "405 " + String.join(" ", here.keySet());
        }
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
