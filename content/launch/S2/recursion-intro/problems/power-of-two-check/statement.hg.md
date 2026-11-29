District cricket board knockout tournaments plan karta hai. Har round me teams jodiyon me khelti hain aur har match ki haarne wali team ghar jaati hai, to agle round me **aadhi** teams hoti hain. Board aise tournaments chahta hai jinme **koi bye na ho**: har round me teams ki ginti even ho, jab tak theek 1 team, champion, na bache.

Ye tabhi chalta hai jab teams ki ginti **power of two** ho: 1, 2, 4, 8, 16, aur aage. 1 team ho to khelne ko kuch nahi, aur wahi champion hai, isliye 1 bhi ginta hai (`1 = 2^0`).

Tumhe `t` numbers milte hain. **Har number `n` ke liye `YES` print karo agar `n` power of two hai, warna `NO`.**

Isse ek recursive function se likho, bina loop ke:

- `isPowerOfTwo(n)` true ya false lautata hai.
- Agar `n = 1`, to jawab haan hai.
- Agar `n` odd hai (aur 1 se bada), to teams ki jodi nahi banti, to jawab nahi hai.
- Warna `n` ka jawab `n / 2` ka jawab hai, yaani agla round.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada lagbhag 60 calls gehri jaati hai.
