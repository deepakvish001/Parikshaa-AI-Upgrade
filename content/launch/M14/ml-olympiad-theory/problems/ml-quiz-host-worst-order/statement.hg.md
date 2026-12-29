Chalaak host ke khilaaf yes/no guessing game mein wo sabse chhoti kul keemat nikaalo jo samajhdar guesser hamesha guarantee kar sake.

**`unavoidable_price(table, price)` likho.** `table` 0 aur 1 ka int64 `(r, n)`: `r` possible rules (rows repeat ho sakti hain), har ek saare `n` questions ka sahi answer, 0 ya 1, batata hai. `price` int64 length `n`.

Rounds:

1. Host koi question `x` bolta hai, koi bhi, dobara bhi.
2. Guest 0 ya 1 jawab deta hai.
3. Host sahi jawab batata hai. Galat ho to guest `price[x]` rupees deta hai.

Host chahta hai wo zyada se zyada de. Wo uske jawab dekhta hai, questions baad mein chunta hai, aur pehle se rule fix karna zaroori nahi: bas **table ki kam se kam ek row ab tak bataye har jawab se match** karni chahiye. Wo hamesha chalata reh sakta hai.

**Sabse chhota whole number `B` return karo** jiske liye jawab dene ka koi tareeka kul `B` se zyada kabhi nahi dilwata, host kuch bhi kare. Inputs ko mat badalna.
