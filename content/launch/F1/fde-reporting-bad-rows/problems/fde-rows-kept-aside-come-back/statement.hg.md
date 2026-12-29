**Class `Desk` likho**: wo sahi rows load karti hai, bad rows alag rakhti hai, aur unke fixes baad mein leti hai, bina naye data ko mitaye.

Zile ka import jo rows alag rakhta hai, schools unhe theek karke sirf theek kiye cells bhejte hain. Ek school ke sudhaar ek nayi file ke baad aaye, aur unhone purani class wapas likh di.

`check(cells)` diya gaya hai: wo row ki problems ki list lautata hai, sahi row ke liye khaali. `cells` ek dict hai jismein `id`, `class` aur `age` hain, har ek text ya `None`.

**`take_file(number, rows)`**: nayi file aayi hai; numbers badhte jaate hain. Har row ek dict hai jismein `row` aur `cells` hain. Ek file mein koi `id` do baar nahi hai.

- Sahi row load hoti hai: uske cells bachche ka record ban jaate hain, us `id` ke purane record ki jagah.
- Bad row `number-row` naam se alag rakhi jaati hai, jaise `3-17`. Bachche ka purana record waisa hi rehta hai.
- Sahi ho ya bad, row mein `id` ho to: us `id` ki har row jo **is file se pehle** se wait kar rahi thi, wait band karti hai aur ab *replaced* hai. Uski abhi ki `id` dekho, ab tak ke sudhaar ke saath.
- Alag rakhi rows ke naam **return karo**, file ke kram mein.

**`take_fixes(fixes)`**: har fix ek dict hai jismein `hold`, yaani `3-17` jaisa naam, aur `cells` hain, sirf theek kiye cells. Unhe ek ek karke lo. Har ek ke liye `[hold, result, problems]` ki list **return karo**:

| Result | Kab |
|---|---|
| `unknown` | is naam se koi row kabhi alag nahi rakhi gayi |
| `done` | pehle ka koi fix is row ko load kar chuka hai |
| `replaced` | ye row pehle hi replaced ho chuki hai |
| `waiting` | theek kiye cells daalne ke baad bhi `check` ko problems milti hain. Row wait karti rehti hai aur theek kiye cells **rakhti** hai |
| `replaced` | row ab sahi hai, par bachche ka record usi file se hai jisse ye row hai, ya baad ki file se. Record rehta hai, row wait karna band karti hai |
| `loaded` | row ab sahi hai aur bachche ka koi record usi file ya nayi file se nahi hai. Wo bachche ka record ban jaati hai, aur usi file ki maani jaati hai jisse use alag rakha gaya tha. Doosri wait karti rows nahi dekhi jaatin, wo wait karti rehti hain |

`problems` `waiting` ke liye wahi hai jo `check` ko mila, warna khaali list. Fix khud `id` ko bhi theek kar sakta hai; tab aakhri teen results theek ki hui `id` ko dekhte hain.

**`report()`** ek dict **return karta hai**: `children` har `id` se uske record ke cells batata hai, `waiting` har wait karti row ke naam se uski abhi ki problems.
