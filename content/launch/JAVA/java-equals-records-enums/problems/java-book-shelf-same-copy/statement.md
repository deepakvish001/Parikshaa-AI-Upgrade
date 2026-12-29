Write the class `Book` with the constructor `Book(String title, int edition)`, and override `equals(Object)` and `hashCode()`.

Two books are **the same** when both `title` (one word) and `edition` number are equal. Capital and small letters are different. A `Book` is never equal to `null` or to an object of another type.

The program makes a new `Book` for every slip of a donated book and adds it to a `HashSet<Book>`. It prints `new` if the set did not have that book yet, `old` if it did, and at the end the number of different books.
