**"Limit 256 MB hai, to 40 MB ka local array theek hai."** Nahi. Stack ki apni limit hai, aam taur par 1 MB se 8 MB. Use global karo, ya `vector` ya `new` lo.

**"Recursion depth matlab calls ki ginti."** Nahi, ye ek saath khuli calls hain. Kul 2^20 calls wala recursion sirf lagbhag 20 gehra ho sakta hai; 10^6 calls ki chain 10^6 gehri hai.

**"Function ke andar `vector<int> v(n)` stack overflow kar sakta hai."** Frame me sirf uska chhota header hai; n elements heap par hain.

**"Java me stack overflow nahi hota, kyunki sab heap par hai."** Objects heap par hain, par har call phir bhi frame push karti hai. 10^5 gehra recursion `StackOverflowError` de sakta hai.

**"`ArrayList<Integer>` ka kharch `int[]` jitna hai."** Har value 4 ki jagah lagbhag 20 bytes: 10^7 values ke liye 38 MB ki jagah lagbhag 191 MB.

**"10^4 chhota hai, to 10^4 × 10^4 table chhoti hai."** Size guna hote hain: 10^8 cells, `int` me lagbhag 382 MB.

**"Chhote input par crash matlab logic galat hai."** Shayad, par pehle bada local array dhoondho.
