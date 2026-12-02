**1. Submasks wala loop 0 chhod deta hai, ya kabhi khatam nahi hota.** `for (s = m; s > 0; s = (s - 1) & m)` khaali submask chhod deta hai. Jab tumhe non-empty groups chahiye to ye sahi hai, aur jab khaali wala bhi ginta hai to galat. Fix `s >= 0` nahi hai: 0 ke baad `(0 - 1) & m` = m aata hai, aur loop hamesha chalta rehta hai. Body ke aakhir me `if (s == 0) break;` wala roop use karo.

**2. Ye sochna ki saare masks ke saare submasks ki cost 4^n ya 2^n hai.** Ye 3^n hai. n = 20 ke liye ye lagbhag 3.5 · 10^9 hai, bahut dheema, jabki 2^20 chhota hai. Double loop likhne se pehle ginti karo.

**3. n bahut bada hone par saare subsets try karna.** n ≤ 20 ke liye 2^n theek hai aur 25 par border par. n = 30 ya 40 par ye bekaar hai. Constraints padho: agar n 40 hai, to problem meet in the middle chahta hai. Agar n 10^5 hai, to wo har bit ki ginti, map ya greedy chahta hai.

**4. Mask loop ke andar n bit loops jab 1 step kaafi ho.** Subset sums n bits par andar ke loop se banana n · 2^n hai. Aksar ye theek hai, par q queries ya tight limit ke saath sabse neeche ke bit wala rule `sum[m] = sum[m ^ low] + w[i]` n = 20 ke liye 20 guna tez hai.

**5. Ye gadbad karna ki item 0 kis taraf hai.** Bit 0 item 0 hai, aur binary print karne par wo sabse daayan digit hai. Mask ke items print karte waqt i ko 0 se upar chalao. Bits print karte waqt n − 1 se neeche jao.

**6. Galat px index.** Positions l se r ka XOR `px[r] ^ px[l - 1]` hai, `px[r] ^ px[l]` nahi. Aur `px[0] = 0` hona zaroori hai, warna position 1 se shuru hone wale stretches kho jaate hain. Map method me iska matlab loop se pehle `seen[0] = 1` hai.

**7. Khiska hua f(n) table.** Pattern n mod 4 = 0, 1, 2, 3 ke liye n, 1, n + 1, 0 hai. Ek aam chook ise n mod 4 = 1 se shuru karna hai. Chhoti values se check karo: f(1) = 1, f(2) = 3, f(3) = 0, f(4) = 4. Aur l se r ka XOR `f(r) ^ f(l - 1)` hai, `f(r) ^ f(l)` nahi.

**8. Contribution method me 32-bit gintiyan.** n = 10^5 ke saath `ones * zeros` 2.5 · 10^9 ho sakta hai, `int` limit ke aage. Aur 30 ke paas ke b ke liye `int` par `count << b` overflow hota hai. Gintiyan aur total `long long` ya `long` me rakho, aur 64-bit value shift karo.

**9. Greedy jo akela bit b test kare.** Check me `ans | (1 << b)` hona chahiye, ab tak jeete bits plus naya. Akela `1 << b` test karna aisa bit rakh sakta hai jo kisi valid choice me upar ke bits ke saath nahi ho sakta, aur jawab bahut bada aata hai. Aur upar ke bit se neeche jao. Upar jaana kaam nahi karta: pehle rakha gaya neeche ka bit baad me upar ka bit rok sakta hai, aur upar ke bit ki value zyada hai.

**10. Greedy me "barabar" check karna.** Check poochhta hai ki kisi choice me cand **hai** ya nahi: `(v & cand) == cand`. Ye poochhna ki result cand ke **barabar** hai fail hota hai jab sabse achhe result me neeche ke extra bits hon.

**11. Precedence.** C++ me `(m >> i) & 1 == 1` ko `(m >> i) & (1 == 1)` padha jaata hai. Wahan ye sanyog se chal jaata hai, kyunki `1 == 1` 1 hai, par `(m >> i) & 1 == 0` hamesha 0 hai. Java me ye compile nahi hota. `((m >> i) & 1) == 1` likho.

**12. Stack par bada table.** C++ me `main` ke andar `long long sum[1 << 20];` stack par 8 MB rakhta hai aur crash kar sakta hai. `vector` ya global array use karo.
