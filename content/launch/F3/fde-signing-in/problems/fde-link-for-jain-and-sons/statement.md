Rewrite the query of a link in the one fixed form that the ledger service uses for its signature.

The service wants every link signed. For a client named "Jain & Sons" it says "wrong signature", because one query can be written in many ways: `Jain%20%26%20Sons` and `Jain+%26+Sons` mean the same.

**Write `canonical_query(query)`.** `query` is the part of the link after the `?`.

1. Cut the query at every `&`. Skip empty pieces. The name ends at the **first** `=`, and the rest is the value. A piece with no `=` has an empty value.
2. Read name and value: `+` is a space, and `%` with two hex digits is one byte of UTF-8 text.
3. Leave out the field named exactly `sig`. It holds the signature itself.
4. Write name and value again. The letters `A` to `Z` and `a` to `z`, the digits, and `-` `.` `_` `~` stay. **Every other byte** becomes `%` and two hex digits in capitals: a space is `%20`, and `/` is `%2F`.
5. Sort the fields by their **new** name, and for equal names by their new value. Compare letter by letter, by character code. All fields stay, even two that are the same.
6. Write each as `name=value`, also when the value is empty, and join them with `&`.

**Return the fixed form, a text.**
