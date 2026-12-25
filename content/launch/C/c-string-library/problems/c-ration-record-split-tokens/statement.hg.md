Mess manager har din ki ration kharidi ek lambe record mein type karta hai. **Entries** `;` se alag hoti hain. Entry ke andar **fields** comma ya space se alag hote hain. Extra separators ka koi matlab nahi: `rice,, 5 40` mein teen fields hain.

Good entry mein theek teen fields hote hain: item, quantity aur rate. Uska amount hai quantity guna rate. Ek, do, chaar ya zyada fields wali entry bad hai. Jis entry mein ek bhi field nahi, use chhod do.

**`void read_record(char *line, struct Summary *s)` likho.** Ye `good` aur `bad` mein dono ginti bhare, `total` mein good entries ke amounts ka jod, aur `top` mein sabse bade amount wala item (barabar ho to pehle wali entry). Koi good entry na ho to `top` `-` hai. `line` ke characters badal sakte ho. Baaki program likha hua hai.
