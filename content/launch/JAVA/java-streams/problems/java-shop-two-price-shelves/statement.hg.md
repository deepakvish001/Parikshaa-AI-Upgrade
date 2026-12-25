Ek dukaandaar `n` items ko do shelves par laga raha hai. Jis item ka price **zyada se zyada `cap`** hai wo `budget` shelf par jaata hai. Baaki har item `premium` shelf par jaata hai.

**`static List<String> shelves(List<Item> items, int cap)` likho**, jahan `Item` `record Item(String name, int price)` hai. Theek do lines return karo, pehle `budget`:

`budget <count>: <names>` aur `premium <count>: <names>`

Shelf par naam diye gaye order mein rehte hain aur `, ` se jude hote hain. Khaali shelf ka count `0` hota hai aur naamon ki jagah `-` dikhta hai. Do items ka naam same ho sakta hai; har ek gina jaata hai.
