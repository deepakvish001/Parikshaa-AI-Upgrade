Ek dukaan apni kaagaz wali bill book scan karti hai. Scanner chhote letters aur digits se bane words ki list deta hai, book ki har line ka ek word, jaise `120rs` ya `total`.

Word mein amount tabhi hai jab wo **digit se shuru ho**. Amount wo number hai jo shuru ke saare digits se banta hai: `45rs` se `45`, `007` se `7`, `0x9` se `0`, `rs50` se kuch nahi.

**Function `readAmounts(words)` likho.** Ye `{ line, amount }` objects ka array return karta hai, har us word ka ek jisme amount hai, words ke order mein. `line` us word ki `words` mein position hai, `1` se ginte hue. `0` amount bhi baaki amounts jaisa hi gina jaata hai.
