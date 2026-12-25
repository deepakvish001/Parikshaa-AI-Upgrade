Ek library books, films aur magazines udhaar deti hai. Neeche wale program mein use hone wali **classes design karo**.

| Kind | Kitne din rakh sakte ho | Late fee |
|---|---|---|
| `book` | `12` din | har late din ke `2` |
| `film` | `5` din | har late din ke `10`, zyada se zyada `60` |
| `magazine` | `8` din | ek baar `15`, chahe kitna bhi late |

Din `d` par di gayi cheez ki due date `d` plus upar wale din hai. Due date par lautana late nahi hai.

- `State` ek `Enum` hai jisme `IN`, `OUT` aur `LOST` hain.
- `Item(price)` ek **abstract** base class hai jisme abstract method `late_fee(days)` hai, jahan `days` kam se kam `1` hai. `Book`, `Film` aur `Magazine` usse inherit karte hain. Class method `Item.from_line(text)` `"film 300"` se `300` price wali `Film` banata hai.
- `Library(items, members)` ko items ki list aur members ki ginti milti hai. Har member bina item ke shuru hota hai aur `0` dena hai. Items aur members `1` se numbered hain. Iske methods print karne wala text return karte hain:

`lend(day, i, m)`: item `i` `IN` nahi hai to `not on shelf`; warna member `m` ke paas `3` items hain to `limit`; warna member par `50` ya zyada baaki hai to `fine due`; warna item do aur `due D` return karo.

`back(day, i)`: item `OUT` nahi hai to `not lent`; warna item phir `IN` ho jaata hai, member par late fee aur chadhti hai, aur `fee F` return hota hai.

`pay(m, a)`: member `a` deta hai, par baaki se zyada kabhi nahi. `owes X` return karta hai.

`lose(i)`: item `OUT` nahi hai to `not lent`; warna wo `LOST` ho jaata hai, member ke items se hat jaata hai, member par uski price aur chadhti hai (late fee nahi), aur `owes X` return hota hai.

`find(i)`: item `LOST` nahi hai to `not lost`; warna wo phir `IN` hai aur `found` return hota hai. Kuch wapas nahi milta.

`item(i)`: state ka naam, aur `OUT` ke liye member aur due day bhi: `OUT 2 17`.

`member(m)`: `holds`, item numbers badhte order mein (kuch nahi to `-`), phir `owes X`.
