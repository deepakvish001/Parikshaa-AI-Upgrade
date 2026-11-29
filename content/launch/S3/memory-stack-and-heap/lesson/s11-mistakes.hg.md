**"Memory limit 256 MB hai, to 40 MB ka local array theek hai."** Nahi. Stack ki apni, bahut chhoti limit hoti hai, aam taur par 1 MB se 8 MB. Array global karo, ya `vector` ya `new` lo.

**"Recursion depth matlab calls ki ginti."** Nahi. Ye ek saath khuli calls ki ginti hai. Jo recursion kul 2^20 calls karta hai wo sirf lagbhag 20 gehra ho sakta hai, jabki 10^6 calls ki chain 10^6 gehri hai.

**"Function ke andar `vector<int> v(n)` stack par hai, to overflow ho sakta hai."** Frame me sirf chhota header hai. n elements heap par hain. (Bahut bada n phir bhi memory limit paar kar sakta hai, zaahir hai.)

**"Java me stack overflow nahi hota, kyunki sab heap par hai."** Objects aur arrays heap par hain, par har method call phir bhi ek frame push karti hai. 10^5 gehra recursion `StackOverflowError` de sakta hai.

**"`ArrayList<Integer>` ka kharch `int[]` jitna hai."** Har element alag object aur ek reference hai, 4 ki jagah lagbhag 20 bytes. 10^7 values ke liye ye 40 MB ki jagah lagbhag 200 MB hai.

**"10^4 chhota hai, to 10^4 × 10^4 table bhi chhoti hai."** Size guna hote hain: 10^8 cells, `int` me 400 MB. Table declare karne se pehle hamesha dimensions guna karo.

**"Pehle test par crash matlab meri logic galat hai."** Shayad, par agar chhote se input par bhi crash ho, to pehle bada local array dhoondho.
