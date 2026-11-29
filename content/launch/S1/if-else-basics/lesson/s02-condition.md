A **condition** is a question with a yes-or-no answer: `marks >= 33`, `n % 2 == 0`, `age < 12`. When the program reaches it, the answer is either **true** or **false**.

Conditions are built with the six **comparison operators** in the table above. Two of them cause most mistakes:

- **`==` compares, `=` assigns.** `x == 5` asks "is x 5?". `x = 5` puts 5 into x. Writing `=` inside an `if` is a classic bug (see the C++ and Java notes).
- **`<` and `<=` differ exactly at the boundary.** `marks > 33` is false for 33; `marks >= 33` is true. Read the statement's words: "at least 33" means `>= 33`; "more than 33" means `> 33`.

A condition's value is a `bool` / `boolean`, so you can even store it: `bool isEven = (n % 2 == 0);`.
