S1 aur S2 ka har Java program `In` naam ki chhoti class par khatam hota hai. Ise ek baar `In in = new In();` se banao aur phir bulao:

- `int` ke liye `in.nextInt()`, `long` ke liye `in.nextLong()`, `double` ke liye `in.nextDouble()`,
- ek shabd ke liye `in.next()`,
- line ke bache hisse ke liye `in.nextLine()`.

Iska andar abhi padhna zaroori nahi. Ye input bade tukdon me `BufferedReader` se padhta hai, jo bade inputs par Java ke `Scanner` se bahut tez hai, jahan `Scanner` Time Limit Exceeded karwa sakta hai. Stage S3 is dabbe ko line-by-line kholta hai.

Iske andar aapko `IOException` aur `try` shabd dikhenge. Abhi inka bas itna matlab hai: **input padhna fail ho sakta hai** (jaise input jaldi khatam ho gaya), aur Java chahti hai ki code bataaye tab kya hoga. Agar program input se zyada values padhta hai, to `In` kuch nahi lautata, aur program exception ke saath ruk jaata hai. Aksar iska matlab hai ki aapke reads input format se match nahi karte.
