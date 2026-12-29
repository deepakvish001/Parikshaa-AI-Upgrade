Zile ka import bad rows ko alag rakhta hai aur baaki load karta hai. Schools alag rakhi rows theek karte hain aur sirf theek kiye cells wapas bhejte hain. Pichhle mahine ek school ne do hafte baad sudhaar bheje. Tab tak ek nayi file unhi bachchon ko nayi class ke saath laa chuki thi, aur der se aaye sudhaar ne purani class wapas likh di.

**Class `Desk` likho**, teen methods ke saath. Function `check(cells)` diya gaya hai: wo row ki problems ki list lautata hai, sahi row ke liye khaali. `cells` ek dict hai jismein `id`, `class` aur `age` hain; cell ek text hai ya `None`.

**`take_file(number, rows)`**: nayi file aayi hai; numbers badhte jaate hain. Har row ek dict hai jismein `row` aur `cells` hain. Ek file mein koi `id` do baar nahi hai.

- Sahi row load hoti hai: uske cells bachche ka record ban jaate hain, us `id` ke purane record ki jagah.
- Bad row `number-row` naam se alag rakhi jaati hai, jaise `3-17`. Bachche ka purana record, agar hai, waisa hi rehta hai.
- Sahi ho ya bad: row mein `id` ho to us `id` ki har wo row jo **is file se pehle** se wait kar rahi thi, purani ho gayi (uski abhi ki `id` dekho, ab tak ke sudhaar ke saath). Wo wait karna band karti hai aur ab *replaced* hai.
- Alag rakhi rows ke naam return karo, file ke kram mein.

**`take_fixes(fixes)`**: har fix ek dict hai jismein `hold`, yaani `3-17` jaisa naam, aur `cells` hain, sirf wo cells jo theek kiye gaye. Unhe ek ek karke lo. Har ek ke liye `[hold, result, problems]` ki list return karo:

| Result | Kab |
|---|---|
| `unknown` | is naam se koi row kabhi alag nahi rakhi gayi |
| `done` | ye row pehle hi kisi fix se load ho chuki hai |
| `replaced` | ye row pehle hi replaced ho chuki hai |
| `waiting` | theek kiye cells daalne ke baad bhi `check` ko problems milti hain. Row wait karti rehti hai, aur theek kiye cells agle fix ke liye **rakhti** hai |
| `replaced` | row ab sahi hai, par bachche ka record usi file se hai jisse ye row hai, ya baad ki file se. Record rehta hai, aur row wait karna band karti hai |
| `loaded` | row ab sahi hai, aur usse naya kuch nahi hai. Wo bachche ka record ban jaati hai, aur usi file ki maani jaati hai jisse use alag rakha gaya tha |

`problems` `waiting` ke liye wahi hai jo `check` ko mila, aur baaki sab ke liye khaali list. Fix khud `id` ko bhi theek kar sakta hai; tab aakhri teen results theek ki hui `id` ko dekhte hain.

**`report()`** ek dict return karta hai: `children` har `id` se uske record ke cells batata hai, aur `waiting` har wait karti row ke naam se uski abhi ki problems.
