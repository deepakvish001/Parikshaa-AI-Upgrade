**Udaharan 1: do number, ulte kram me.** `first` aur `second` padho, `second first` chhapo. C++ tab ko `14 9` ek line me milta hai; Java tab ko `14` aur `9` do line me. Code ek hi tarah ka hai: reads newlines chhodte hain, isliye sirf kram maayne rakhta hai.

**Udaharan 2: ek shabd, phir ek number.** `Kiran 12` → `Kiran is 12`. Shabd space par rukta hai; number uske baad aata hai. Agar dono reads ulat diye, to C++ `Kiran` ko number ki tarah padhne ki koshish karke fail hoga, aur Java exception ke saath rukegi.

**Udaharan 3: seedhe bade type me padho.** Doori 4000000000 ho sakti hai, 2^31 − 1 se zyada. Isliye C++ ise `long long` me padhta hai aur Java `in.nextLong()` use karti hai. Ise `int` me padhne se kisi bhi hisaab se pehle hi galat value mil jaati.

**Udaharan 4** (shabd aur line wale section me) `getline` aur `in.nextLine()` se spaces wala pata padhta hai. Neeche **Udaharan 5** ek number aur phir ek line padhta hai.
