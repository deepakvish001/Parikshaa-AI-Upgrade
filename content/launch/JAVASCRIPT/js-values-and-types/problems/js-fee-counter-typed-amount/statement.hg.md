School ke fee counter par parents box mein amount type karte hain, aur har tarah ki cheez type karte hain. Clerk ka program har text ko chaar mein se ek kind mein daalta hai.

**Function `readFee(text)` likho** jo ek string return kare. Ye rules isi order mein lagao:
1. agar `text` khaali hai ya sirf spaces hain, to `blank` return karo;
2. `n` wo number maano jo unary `+` (`Number` jaisa) poore text se banata hai. Agar `n` poora number hai aur `n` `0` ya usse bada hai, to `ok ` ke baad `n` return karo;
3. warna `m` ko `parseInt(text, 10)` maano. Agar `m` ek number hai jo `0` ya bada hai, to `check ` ke baad `m` return karo;
4. warna `reject` return karo.

Isliye `"12rs"` par `check 12` aata hai, kyunki sirf uski shuruaat number hai. Function ke aas paas ka program likha hua hai.
