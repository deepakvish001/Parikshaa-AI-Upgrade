Tumhe `n` milta hai. **`n` rows ki right-aligned staircase print karo.** Upar wali row me 1 box, agli me 2, aur neeche `n`. Box character `#` hai aur khaali jagah space. Row `i` (upar 1 se neeche `n` tak) me left par `n - i` **spaces** aur phir `i` characters `#` hain, to har row ek hi right edge par khatam hoti hai. Row ke aakhri `#` ke baad spaces mat print karo.

Function `staircase(n)` likho. Ye poori tasveer ek string ki tarah lautata hai, jisme har row new line par khatam ho. Iske aas-paas ka program `n` padhta hai aur tumhara function jo lautaye use ek baar print karta hai.

`n = 900` par tasveer me lagbhag 810000 characters hain. Ise ek string me banao: C++ me `+=` se jodo, Java me `StringBuilder` use karo, kyunki Java me String par `+=` har baar poori string copy karta hai.
