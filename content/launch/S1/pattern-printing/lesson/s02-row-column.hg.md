Har pattern ke liye yahi chaar kadam use karo:

1. **Banao:** chhote n ke liye, jaise n = 4, pattern ko kaagaz par grid ki tarah banao. Upar se rows ko 1 se n number do.
2. **Gino:** har row me baayein se daayein kya hai: pehle spaces, phir stars ya numbers.
3. **Har ginti ko formula me likho**, row number i ke hisaab se. Formula ko pehli aur aakhri row par jaancho.
4. **Code karo:** rows par bahar wala loop, row ke har hisse ke liye ek andar wala loop, phir newline.

n = 4 ka right triangle lo:

```text
*
**
***
****
```

| row i | stars | formula |
|---|---|---|
| 1 | 1 | i |
| 2 | 2 | i |
| 3 | 3 | i |
| 4 | 4 | i |

Row i me i stars hain, isliye andar wala loop `j <= i` tak chalta hai. Yahi Udaharan 1 hai.

Bahar wala loop jawab deta hai "kaunsi row?". Andar wala loop jawab deta hai "is row me kitne?". Newline andar wale loop ke **baad** aati hai, har row me ek baar. Agar use andar wale loop ke andar rakh doge, to har star apni alag line par aayega.
