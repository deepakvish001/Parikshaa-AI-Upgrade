## Samasya

**Har attendance code ki list banao jo sach mein use hua hai, uski ginti aur uske pehle aur aakhri din ke saath.**

## Samasya samjho

Clerk ko aaj ke codes pata hain. Table mein 20 saal ke codes hain. Ye chhoti list "aapke codes ka kya matlab hai?" ko "`X` kya tha, jo aap 2007 se 2009 tak lagate the?" bana deti hai, aur is sawaal ka jawab koi de sakta hai.

- Bina code wali rows bhi khabar hain, isliye NULL list mein rehta hai.
- `P` aur `p` alag rehte hain. Unka matlab ek hai ya nahi, ye depot batayega, hum andaaza nahi lagayenge.

> **Note:** Dates text hain, din, mahina, saal ke order mein. Text left se compare hota hai, isliye `MIN` sabse pehle mahine ka din dekhega.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 ek hi mahine ke andar hai, aur wahan galat query bhi sahi dikhti hai. Sample 2 saal paar karta hai: text ke hisaab se `02-01-2026`, `30-12-2025` se pehle aata hai, par calendar mein baad mein.

Isliye pehle har date ko palto. `SUBSTR` saal, mahina aur din alag nikaalta hai, aur `||` unhe `YYYY-MM-DD` mein jodta hai. Is order mein sabse chhota text hi sabse pehla din hai. Phir `MIN` aur `MAX` apna kaam kar dete hain.

NULL date `SUBSTR` aur `||` ke baad bhi NULL rehti hai, aur `MIN` aur `MAX` use chhod dete hain. `COUNT(*)` phir bhi us row ko ginta hai.

> **Note:** Bina date wali rows ko filter mat karo. Jo code sirf aisi rows par hai woh tumhari list se gayab ho jaayega.

## Code likho

Pehla tab text ko ulte order mein likhta hai. Doosra 20090228 jaisa number banata hai aur numbers compare karta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisa code jiski ek bhi date nahi, naya saal, 29 February, aur barabar ginti wale codes try karo.

**Time complexity:** `n` rows ki dates palatne ke liye `O(n)`, aur unhe code se group karne ke liye `O(n log n)`.

**Pehli meeting mein ye list le jao: ye tumse behtar sawaal poochti hai.**
