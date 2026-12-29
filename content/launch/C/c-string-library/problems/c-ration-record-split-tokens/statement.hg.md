**`void read_record(char *line, struct Summary *s)` likho.** `line` kharidi ka record hai: **entries** `;` se alag hoti hain, aur entry ke andar **fields** comma ya space se. Extra separators ka koi matlab nahi: `rice,, 5 40` mein teen fields hain.

Good entry mein theek teen fields hote hain: item, quantity aur rate. Uska amount hai quantity guna rate. Ek, do, chaar ya zyada fields wali entry bad hai. Jis entry mein ek bhi field nahi, use chhod do.

`good` aur `bad` mein dono ginti bharo, `total` mein good entries ke amounts ka jod, aur `top` mein sabse bade amount wala item (barabar ho to pehle wali entry). Koi good entry na ho to `top` `-` hai. `line` ke characters badal sakte ho. Baaki program likha hua hai.
