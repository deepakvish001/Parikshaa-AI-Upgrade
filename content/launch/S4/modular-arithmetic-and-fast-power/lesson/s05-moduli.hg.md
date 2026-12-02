**10^9+7 kyun?** 3 wajah hain, aur 3 me se har ek maayne rakhti hai.

1. **Ye kaafi bada hai.** Jawab lagbhag 10^9 values me faile hote hain, to 2 alag asli jawab shayad hi ek remainder share karte hain, aur galat program shayad hi kismat se match karta hai.
2. **Ye kaafi chhota hai.** Ye 2^30 se neeche hai, jo lagbhag 1.07 · 10^9 hai. To a + b `int` me bhi fit hota hai, bas: 2 · (10^9 + 6) = 2000000012, 2147483647 se neeche. Aur a · b 2^60 se neeche hai, to `long long` me kuch jodon ki jagah ke saath fit hota hai. 10^12 + 39 jaisa bada modulus har product ke liye mulmod maangta.
3. **Ye prime hai.** Isi se division mumkin hota hai. 1 se M − 1 tak har value ka inverse hai, aur Fermat ki little theorem use deti hai. 10^9 = 2^9 · 5^9 jaisa modulus ye tod deta hai: mod 10^9 me 2 ka koi inverse nahi, kyunki 2 · x hamesha even hai, aur even number kabhi even modulus ke multiple se 1 zyada nahi hota.

**998244353** doosra common modulus hai. Ye bhi prime hai aur 2^30 se neeche. Ye 119 · 2^23 + 1 ke barabar hai, to M − 1 me factor 2^23 hai. Number-theoretic transform, polynomials ko tezi se guna karne ka tareeka, theek yahi maangta hai. Agar 998244353 dikhe, to problem me shayad convolution chhupa hai, par is chapter ka har niyam wahi hai. Kuch problems 10^9 + 9 use karti hain, jo bhi prime hai.

**Jab m kuch aur ho.** Problem apna m de sakti hai, 10^18 tak, ya prime nahi. Tab 2 sawaal poochho. Kya `a * b` fit hota hai? Agar m lagbhag 3 · 10^9 se upar hai, to mulmod use karo. Kya divide karna hai? Agar m prime nahi, to Fermat kaam nahi karta, aur inverse shayad ho hi na. Power a^b mod m kisi bhi m ≥ 1 ke liye chalti hai.
