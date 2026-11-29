1 template, 2 types, kadam-kadam. `maxOf` `best` rakhta hai, use pehle item se shuru karta hai, aur jab bhi baad wala item bada ho to use badal deta hai. `main` ise pehle ints 4, 9, 2 par aur phir strings "fig", "pear", "apple" par bulata hai.

| Call | `T` | "Bada" ka matlab |
|---|---|---|
| `maxOf(nums)` | `int` (Java: `Integer`) | bada number |
| `maxOf(fruits)` | `string` (Java: `String`) | dictionary kram me baad wala |

Dono calls ke liye loop ka text ek hi hai; `T` ke saath sirf `<` (ya `compareTo`) ka matlab badalta hai. C++ me compiler ne 2 alag functions banaye. Java me 1 method 2 baar chala, aur andar jaate waqt ints `Integer` me box hue.

Strings par dhyan do: "pear" "fig" ko harata hai kyunki p f ke baad aata hai, aur "apple" "pear" se haarta hai bhale hi wo sabse lamba word hai. Strings akshar-dar-akshar compare hoti hain, lambaai se nahi.
