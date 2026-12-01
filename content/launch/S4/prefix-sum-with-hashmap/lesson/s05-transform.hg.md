Kai sawaal pehli nazar me "total k" nahi poochhte. Har value me chhota sa badlaav unhe usi me badal deta hai. Values badlo, pass wahi rakho.

- **0s aur 1s barabar.** Har 0 ko -1 aur har 1 ko +1 likho. Barabar ginti matlab total 0. Yahi queue me B aur G, vowels aur consonants, ya jeet aur haar ke liye chalta hai.
- **Jeet haar se theek d zyada.** W = +1, L = -1, D = 0, aur total d dhoondho.
- **Average theek t.** `a[i] - t` lo, jaise hal kiye udaharan 2 me.
- **Total k se divisible.** Mod k me same remainder wale 2 prefixes ka antar k ka multiple hota hai. To key `pre mod k` hai, aur tum wahi remainder dhoondhte ho.
- **Total ka remainder mod k me r.** `(pre - r) mod k` dhoondho.
- **Odd total.** Ye mod 2 me remainder 1 hai. Ya prefix ki sirf parity rakho, 0 ya 1.
- **XOR barabar x.** Prefix XOR lo: XOR khud ko undo karta hai, to `pre ^ x` dhoondho.

**Remainder ka jaal.** C++ aur Java me `%` left side ka sign rakhta hai: `-3 % 5` `-3` hai, 2 nahi. Prefixes aksar negative hote hain, aur `key - r` bhi. Tab keys 2 aise sets me bant jaati hain jo kabhi nahi milte. Safe remainder C++ me `((pre % k) + k) % k` aur Java me `Math.floorMod(pre, k)` hai. Dono hamesha 0 se k - 1 tak dete hain.

**Hal kiya udaharan 3.** Kolkata ki ek mithai dukaan rasgulle k = 5 ke dibbon me pack karti hai. Har din wo apne stock ka badlaav likhti hai: `4 -7 3 -6 8 2 -1 -4`. **Dinon ke kitne stretches me kul badlaav ke baad theek r = 2 bachte hain?** -3 ka total bhi ginta hai, kyunki -3 = 5·(-1) + 2.

Prefixes `4 -3 0 -6 2 4 3 -1` hain, aur unke safe remainders `4 2 0 4 2 4 3 4` hain. Har din pass `(key - 2) mod 5` dhoondhta hai. Safe remainder ke saath wo 8 ginta hai, aur brute force sehmat hai. Saade `%` ke saath wo 6 ginta hai: jaise, prefix 0 par wo 3 ki jagah -2 dhoondhta hai.

Wahi program 5 rasgulle roz wale 100000 dinon ke stretches r = 0 ke saath ginta hai: har stretch, 5000050000. Iske liye 64-bit ginti chahiye.

> **Note:** Jab k chhota ho, to k counts ka array map ki jagah le sakta hai. Jab k 10^9 tak ho, map hi rakho.
