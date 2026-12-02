Bit b ki value 2^b hai. Uske neeche ke saare bits milakar zyada se zyada 1 + 2 + ... + 2^(b − 1) = 2^b − 1 ke hain. Ye 2^b se kam hai. To **bit b set wala number har us number ko harata hai jo b ke upar usse match karta hai aur jisme bit b clear hai, chahe unke neeche ke bits kuch bhi hon.** Number ko jitna ho sake bada banane ke liye, jo sabse upar ka bit jeet sako jeeto, phir agla, aur neeche wale jeetne ke liye upar ka bit kabhi mat chhodo.

Isse "AND (ya koi aur bit result) jitna ho sake bada banao" ka ek greedy tareeka milta hai:

1. `ans = 0` se shuru karo.
2. b ko sabse upar ke bit se 0 tak le jao, `cand = ans | (1 << b)` try karo.
3. Poochho: **kya koi valid choice hai jiske result me cand ka har bit ho?** Agar haan, `ans = cand` karo. Agar nahi, bit b ko hamesha ke liye chhod do.
4. Aakhir me ans sabse achha result hai.

Step 3 ka check hi wo hissa hai jo problem se problem badalta hai. Isme pehle jeete bits aur naya bit saath test hone chahiye, `ans | (1 << b)`, kabhi akela bit b nahi. Jis choice me bit b ho par upar ka koi bit kho jaaye, wo kam ki hai.

**Udaharan: kam se kam L dinon ke stretch ka sabse bada AND.** Ek sensor roz ek 6-bit status bhejta hai, har pass hue check ka 1 bit. Dinon ke ek stretch ke liye AND wo checks rakhta hai jo uske har din pass hue. Kam se kam L dinon ke kis stretch ka AND sabse bada hai? cand ka check aasaan hai: stretch ke AND me cand tabhi hai jab usme har value me cand ho, yaani `(v & cand) == cand`. To aisi values ka sabse lamba run dhoondho aur use L se compare karo. Ye har bit par O(n) hai aur 2^30 se chhoti values ke liye kul O(30 · n).

Program ye 10 dinon ke liye karta hai, `45 61 29 63 60 46 31 62 47 13`, L = 3 ke saath. Ye 32 (3 ka run, rakho), 48 (2 ka run, chhodo), 40 (rakho), 44 (rakho), 46 (chhodo) aur 45 (chhodo) try karta hai. Jawab 44 = `101100` hai, din 4 se 6 se: `63 & 60 & 46` = 44. Bit 4 dekho: 48 fail hua, to bit 4 chhoot gaya, par bit 3 phir bhi agla try hota hai, ans = 32 ke saath, 48 nahi. Saare stretches par loop bhi 44 deta hai.

**Check sirf "cand rakhta hai" kyun dekhta hai, "cand ke barabar" kyun nahi?** Kyunki final AND me aur bits ho sakte hain. Wo baad me milte hain, neeche ke b par.

**OR ka kya?** Ek group ka OR value jodne par sirf badhta hai. To kisi bhi group ka sabse bada OR bas sab kuch ka OR hai. Greedy mushkil versions ke liye hai. Jaise, OR ko jitna ho sake chhota banane ke liye, upar se chalo aur har bit ko 0 rakhne ki koshish karo: bit tabhi allow karo jab use taal na sako. Wahi ginti wala tark ise safe banata hai.

Yahi dhaancha "tumhare chune k values ka sabse bada AND" hal karta hai: bit b rakho agar kam se kam k values me `ans | (1 << b)` ho. Ek pair ka sabse bada XOR bhi upar ke bit se chalta hai, par uske check ko binary trie chahiye, jo baad ke stage me aata hai.
