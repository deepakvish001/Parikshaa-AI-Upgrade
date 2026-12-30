**Write a class `Buckets` that decides, for each student, whether a school board's result site serves a request now or asks the student to wait.**

On result day some students press refresh all the time. So every student has a bucket of tokens, and a request is served only if the bucket can pay its cost.

The program makes one `Buckets(size, tokens, seconds)` and calls one method, `ask(user, now, cost)`. `now` is the time in whole seconds; it never goes back.

- A student's bucket is **full**, with `size` tokens, until the first request of that student.
- A bucket gains `tokens` tokens in every `seconds` seconds, evenly: in `t` seconds it gains `t * tokens / seconds`, and **a part of a token counts**. It never holds more than `size`; what does not fit is lost.
- If the bucket holds `cost` tokens or more, take `cost` out and return `0`: served.
- If not, take nothing and return the **wait**: the smallest whole number of seconds after which the bucket would hold at least `cost`, if this student asks nothing until then.

One student's requests never touch another student's bucket.

**Work in whole numbers only.** Keep every part of a token exactly: do not round it, do not drop it, and do not use floats. With 2 tokens in 5 seconds, 1 second is worth exactly 2/5 of a token, and 5 requests a second apart must lose nothing of it.

**In Java, C++ and JavaScript.**

- Java and C++: `ask` returns a `long` (`long long`), `0` for served.
- JavaScript: every number is a float, but whole numbers up to 2^53 are exact. `/` can give a fraction, so keep to whole numbers.
