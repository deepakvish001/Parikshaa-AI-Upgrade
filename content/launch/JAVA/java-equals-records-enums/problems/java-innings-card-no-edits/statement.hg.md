Cricket scorer ek innings save karta hai: har ball ke runs aur batters ke naam. Save hone ke baad wo **kabhi nahi badalni chahiye**, chahe program apne arrays aur lists ko dobara use aur edit karta rahe.

**Class `Innings` likho**, jise banne ke baad badalne ka koi raasta na ho:

- `Innings(int[] runs, List<String> batters)`
- `int at(int i)`: ball `i` ke runs (`0` se ginti).
- `int total()`: saare runs ka sum.
- `int[] runs()`: saari balls ke runs.
- `List<String> batters()`: naam, isi order mein. Caller returned list ko badalne ki koshish kar sakta hai; wo `UnsupportedOperationException` se mana kar sakti hai.
- `Innings with(int i, int r)`: ek **nayi** innings jo is jaisi hai, bas ball `i` par `r` runs hain.

Aas paas ka program likha hua hai. Wo apna ek array aur ek list, aur saved innings ki `1` se numbered list rakhta hai.
