Nested choices wale rule ki value nikaalo. Rule ek string hai. Wo ya to ek akela jawab hai, yaani koi digit ya letter `T` ya `F`, ya ek choice jo `c?x:y` likhi jaati hai:

- `c` ek sensor reading hai, letter `T` (true) ya `F` (false);
- `x` aur `y` khud bhi rules hain;
- agar `c` `T` hai to choice ki value `x` ki value hai, warna `y` ki value.

Choices **daayein se baayein group hoti hain**, yaani `T?1:F?2:3` ka matlab `T?1:(F?2:3)` hai. Brackets nahi hote.

**Wo ek character batao jo rule deta hai.**

Function `readCard(rule)` likho (Python aur C me: `read_card`) jo ye character lautaye.
