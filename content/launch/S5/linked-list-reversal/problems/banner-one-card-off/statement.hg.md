Gyan Deep School ke annual fest ke liye art club stage ke upar letter cards ka ek banner lagata hai. `n` cards hain, `1` se `n` tak numbered, ek dhaage par ek ke baad ek bandhe hue. Card `h` sabse pehle latakta hai, aur har card `i` ke liye, `next[i]` wo card hai jo card `i` ke theek baad bandha hai, ya `0` agar card `i` aakhri hai. Card `i` par lowercase letter `ch[i]` hai.

Meena ma'am chahti hain ki banner **baayein se daayein aur daayein se baayein ek jaisa padha jaaye**, kyunki stage ke peeche ek bada sheesha hai. Naye cards banane ka samay nahi hai. Par wo **zyada se zyada ek card utaar** sakti hain; uske dono taraf ke cards phir aapas me bandh jaate hain.

Jaise, banner `madaam` dono taraf se ek jaisa nahi padha jaata, par beech ke do `a` cards me se ek utaarne ke baad ye `madam` padha jaata hai, jo ek jaisa hai. Banner `mithai` ek card utaar kar theek nahi ho sakta.

Tumhe kai banners milte hain. **Har ek ke liye `YES` print karo agar zyada se zyada ek card utaarne ke baad wo dono taraf se ek jaisa padha jaaye, warna `NO`.** Jo banner pehle se dono taraf ek jaisa padha jaata hai wo `YES` hai.

Ek function `canFixWithOne(nxt, ch, n, head)` likho (Python aur C me: `can_fix_with_one`) jo ek banner ka jawab de. `O(1)` extra memory use karo: letters ko nayi list ya string me copy mat karo. Jaanchte hue tum chain ke hisse ulte kar sakte ho, par lautane se pehle **har link waisa hi chhodo jaisa mila tha**. Tum pointers ya references ke saath asli nodes bana sakte ho, ya arrays use kar sakte ho jaise input unhe deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Card utaarna uske baad ke har card ki position badal deta hai. Cards ki pehli bemel jodi par do cards hain jinhe tum utaar sakte ho, aur kabhi-kabhi unme se sirf ek kaam karta hai.
