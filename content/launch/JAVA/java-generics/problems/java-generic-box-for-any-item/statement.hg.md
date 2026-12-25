Ek festival gift shop mein do display boxes hain. Box `1` mein mithai ka **naam** rehta hai (`String`). Box `2` mein **price tag** (`Integer`). Box mein ek item hota hai ya kuch nahi.

**Ek hi generic class `Box<T>` likho** jo dono ke liye chale:

- `boolean put(T item)`: box khaali ho to item rakho aur `true` return karo. Bhara ho to kuch mat badlo aur `false` return karo.
- `T look()`: item return karo aur use andar rehne do. Box khaali ho to `null`.
- `T take()`: item return karo aur box khaali kar do. Box khaali ho to `null`.
- `int filled()`: is box par `put` kitni baar `true` return kar chuka hai.

`main` likha hua hai. Wo ek `Box<String>` aur ek `Box<Integer>` banata hai aur un par orders chalata hai.
