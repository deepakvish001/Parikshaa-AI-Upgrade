A village library notes every donated book on a slip: its `title` (one word) and its `edition` number. Two slips mean **the same book** when both the title and the edition are equal. Capital and small letters are different.

**Write the class `Book`** with the constructor `Book(String title, int edition)`, and override `equals(Object)` and `hashCode()`. A `Book` is never equal to `null` or to an object of another type.

The program around the class is written for you. It makes a new `Book` for every slip and adds it to a `HashSet<Book>`. For each slip it prints `new` if the set did not have that book yet, and `old` if it did. At the end it prints the number of different books.
