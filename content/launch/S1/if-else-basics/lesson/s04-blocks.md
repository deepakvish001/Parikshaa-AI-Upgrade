A **block** is the group of lines between `{` and `}`. The `if` controls the whole block.

C++ and Java allow you to drop the braces when the block has only one line:

```text
if (age < 12)
    pay = price / 2;
```

**Do not do this yet.** If you later add a second line, only the first one belongs to the `if`, even though the indentation makes both look inside:

```text
if (age < 12)
    pay = price / 2;
    cout << "child" << "\n";     // runs for EVERY age
```

**Rule for this course: always write the braces.** Indent the lines inside one Tab so you can see at a glance which lines the `if` controls.
