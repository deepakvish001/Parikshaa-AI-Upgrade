Ek dawai ke liye class `Store` likho, jiska stock expiry day se note hota hai.

- `void add(int day, int units)`: `day` par expire hone wale `units` aur aate hain.
- `long discard(int today)`: `today` se **pehle** expiry wala saara stock phenko aur kitne units phenke wo lautaao.
- `SortedMap<Integer, Long> from(int day)`: expiry day `day` ya baad wala stock (expiry day se units). Ye **up to date rahe**: baad ke `add` aur `discard` ismein dikhein.

Program har `watch` par `from` ek baar call karke map rakhta hai. `peek k` `k`-ve rakhe map ka pehla din aur uske units print karta hai.
