**Ek generic class `Box<T>`** likho jo ek item ya kuch nahi rakhe. Ye box `1`, mithai ka naam (`String`), aur box `2`, price tag (`Integer`), dono ke liye chale.

- `boolean put(T item)`: khaali ho to item rakho, `true`. Bhara ho to kuch mat badlo, `false`.
- `T look()`: item do aur rakhe raho; khaali ho to `null`.
- `T take()`: item do aur box khaali karo; khaali ho to `null`.
- `int filled()`: is box par `put` kitni baar `true` laut chuka.

`main` likha hua hai. Wo `Box<String>` aur `Box<Integer>` banata hai aur orders chalata hai.
