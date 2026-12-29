**Function `readAmounts(words)` likho** jo scan ki hui bill book ke words se amounts nikaale. Har word chhote letters aur digits se bana hai, jaise `120rs` ya `total`.

Word mein amount tabhi hai jab wo **digit se shuru ho**. Amount wo number hai jo shuru ke saare digits se banta hai: `45rs` se `45`, `007` se `7`, `0x9` se `0`, `rs50` se kuch nahi.

`{ line, amount }` objects ka array return karo, har us word ka ek jisme amount hai, words ke order mein. `line` us word ki `words` mein position hai, `1` se ginte hue. `0` amount bhi baaki amounts jaisa hi gina jaata hai.
