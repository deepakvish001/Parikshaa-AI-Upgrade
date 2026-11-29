Read the **Input** section of the statement and write one read per value, in the same order, with the type from the constraints. For example:

> The first line has a name and an age. The second line has the price of a ticket, up to 10^10.

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| name | one word | `cin >> name;` | `in.next()` |
| age | small whole number | `cin >> age;` | `in.nextInt()` |
| price | up to 10^10 | `long long price; cin >> price;` | `in.nextLong()` |

Three checks before you move on:

1. **Same order** as the statement.
2. **Right type** for the largest value.
3. **Word or line?** If the value can contain spaces, read a line.

Then print what you read once, to be sure, and remove that print before submitting.
