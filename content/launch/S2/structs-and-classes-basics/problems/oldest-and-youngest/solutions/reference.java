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

    // Two running bests in one loop. Strict > and < keep the first person on a tie.
    // Returns both indexes in one small array: {oldest, youngest}.
    static int[] oldestAndYoungest(Person[] people) {
        int old = 0;
        int young = 0;
        for (int i = 1; i < people.length; i++) {
            int age = people[i].age;  // viz: look
            if (age > people[old].age) {
                old = i;  // viz: older
            }
            if (age < people[young].age) {
                young = i;  // viz: younger
            }
        }
        return new int[]{old, young};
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
