**Rewrite the class `PasswordChecker`** so that it names every problem of a password at once, and so that two pages can have different rules at the same time.

The code in the starter works for one page. It holds a whole rule engine: rules with names and priorities, and one table that all checkers share. There are only two rules. The engine stops at the first rule that fails, and a second checker overwrites the rule of the first one.

- `PasswordChecker(least)`: a checker for passwords of at least `least` characters. Checkers do not disturb each other.
- `problems(password)` returns a new list of words. It holds `short` when the password has fewer than `least` characters, and `no-digit` when none of its characters is a digit `0` to `9`. When both are true, both words are in the list, `short` first. For a good password the list is empty.
- `isGood(password)` returns true when the password has no problem.

The list belongs to the caller. The program adds a word of its own to it after printing. The next answer must not contain that word.

You do not have to keep the other classes of the starter. In Python the method is `is_good`.
