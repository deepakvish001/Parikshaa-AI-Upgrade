Colony puja ke liye volunteers chanda jama karte hain. Unki copy ki har line mein ek `label` (family ka chuna naam) aur `amount` hai. Families kuch bhi chunti hain: `lane`, `42`, `7`, yahan tak ki `constructor` ya `__proto__`.

**Function `groupByLabel(book)` likho.** Ye ek `Map` return karta hai: har label (string) se uske amounts ki array, **copy ke order mein**. `Map` ke labels usi order mein hone chahiye jismein wo copy mein **pehli baar** aaye.

`book` **array nahi hai**. Ye ek sealed object hai jiska ek hi method hai, `book.reduce(...)`, jo array wale method jaisa chalta hai. Har record ek object `{ label, amount }` hai.

Function ke aas paas ka program likha hua hai. Wo har group ki ek line print karta hai.
