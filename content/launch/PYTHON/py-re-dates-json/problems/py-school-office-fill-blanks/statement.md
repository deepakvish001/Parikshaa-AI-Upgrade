The school office writes letters from templates. A **blank** is one of these:

- `{name}`
- `{name:default}`

Here `name` is one or more small letters `a` to `z`, and `default` is any text without `{` or `}`, possibly empty. Any other use of braces, such as `{Name}`, `{}` or a lone `{`, is ordinary text.

Each blank is filled like this:

1. If the office knows a value for `name`, the blank becomes that value, even when the value is empty.
2. Else, if the blank has a `:`, it becomes its default.
3. Else it stays exactly as written, and it counts as **missing**.

A value is put in as it is: braces or blanks inside a value or a default are **not** filled again.

**Write the function `fill(line, values)`.** `values` is a dictionary. Return a tuple `(new_line, missing)`, where `missing` is the number of blanks of this line that stayed.

The program around your function reads the data and prints every new line inside square brackets, then the total number of missing blanks.
