Volunteers collect money for the colony puja. Each line of their book has a `label` (the name a family chose) and an `amount`. Families choose anything: `lane`, `42`, `7`, even `constructor` or `__proto__`.

**Write the function `groupByLabel(book)`.** It returns a `Map`: each label (a string) points to the array of its amounts, **in the order of the book**. The labels of the `Map` must be in the order in which they **first appear** in the book.

`book` is **not an array**. It is a sealed object with a single method, `book.reduce(...)`, which works like the array method. Every record is an object `{ label, amount }`.

The program around your function is written for you. It prints one line for every group.
