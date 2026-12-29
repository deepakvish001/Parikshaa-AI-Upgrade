**Write the class `EmailBuilder`**, which collects the parts of an email one by one and makes the `Email` at the end.

The class `Email` is given. It takes all its parts at once: `Email(to, cc, subject, lines)`.

`EmailBuilder()` starts empty and has five methods:

- `to(name)` adds a receiver.
- `cc(name)` adds a person who gets a copy.
- `subject(word)` sets the subject. If it is called again, the last word counts. If it is never called, the subject is `no-subject`.
- `line(word)` adds a line to the body.
- `build()` returns a new `Email` with everything collected so far.

The rules:

- `to`, `cc`, `subject` and `line` return the same builder, so that calls can be chained: `b.to("asha").subject("exam")`.
- They may be called in any order. Names and lines keep the order of adding, and a repeated one stays repeated.
- `build()` refuses an email without a receiver: it throws `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++ and `Error` in JavaScript. A `cc` alone is not a receiver.
- `build()` never changes the builder, also when it refuses. You can add more and build again.

The program works on several drafts at once. Each draft has its own `EmailBuilder`.
