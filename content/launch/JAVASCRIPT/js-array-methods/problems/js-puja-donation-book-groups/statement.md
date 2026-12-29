**Write the function `groupByLabel(book)`**, which groups the amounts in a donation book by label.

Every record is an object `{ label, amount }`. A label can be anything: `lane`, `42`, `7`, even `constructor` or `__proto__`.

It returns a `Map`: each label (a string) points to the array of its amounts, **in the order of the book**. The labels of the `Map` must be in the order in which they **first appear** in the book.

`book` is **not an array**. It is a sealed object with a single method, `book.reduce(...)`, which works like the array method.

The program around your function is written for you. It prints one line for every group.
