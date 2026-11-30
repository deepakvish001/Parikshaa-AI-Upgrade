import java.io.*;
import java.util.*;

public class Main {
    static class Person {
        String name;
        int age;

        Person(String name, int age) {
            this.name = name;
            this.age = age;
        }
    }

    // Return {index of the oldest person, index of the youngest person}.
    // On a tie, use the first such person.
    static int[] oldestAndYoungest(Person[] people) {
        // TODO: your code here
        return new int[]{0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Person[] people = new Person[n];
        for (int i = 0; i < n; i++) people[i] = new Person(in.next(), in.nextInt());
        int[] r = oldestAndYoungest(people);
        StringBuilder out = new StringBuilder();
        out.append(people[r[0]].name).append('\n').append(people[r[1]].name).append('\n');
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
