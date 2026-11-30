Kai problems bhes badle hue prefix sums hain. 2 shakalein baar-baar aati hain.

**Equilibrium index.** Ek line me wazan rakhe hain. Aisi jagah `i` dhoondho jahan uske left ka jod uske right ke jod ke barabar ho. `i` wali value khud kisi side me nahi.

Dheema tareeka har `i` ke liye dono sides jodta hai: O(n²). Tez tareeka 1 baat use karta hai: `left + a[i] + right = total`. To `total` ek baar nikaalo. Phir left se right chalo aur `left` rakho, yaani `i` se pehle ka jod. Har kadam par `right = total - left - a[i]`. Agar `left == right`, to mil gaya. Nahi to `a[i]` ko `left` me jodo aur aage badho. Ye O(n) time aur O(1) extra memory hai. Tum `pre` array banate bhi nahi: `left` hi prefix sum hai, 1 variable me rakha hua.

7 boxes lo jinke wazan 2, 7, 1, 6, 3, 5, 2 hain. Total 26 hai. Box 4 (wazan 6) par left side 2 + 7 + 1 = 10 hai aur right side 3 + 5 + 2 = 10 hai. Box 4 jawab hai.

**Balance.** Canteen card me paisa aata aur jaata hai: +50, -20, -40, +30, -25, +10. Har din ke baad ka balance ek prefix sum hai: 50, 30, -10, 20, -5, 5. Ab sawaal aasan hain:

- Balance pehli baar zero se neeche kab gaya? Din 3 par.
- Sabse kam balance kya hai? Wo -10 hai. To card ko kabhi zero se neeche na jaane ke liye shuru me kam se kam 10 chahiye.
- Kya card wahin khatam hua jahan se shuru hua? Sirf tab jab aakhri prefix 0 ho.

Yahi idea brackets bhi jaanchta hai. `(` ko +1 aur `)` ko -1 gino. Brackets ki string tab balanced hai jab koi prefix 0 se neeche na jaaye aur aakhri prefix 0 ho.

1 aur shakal agle chapters me aati hai. 2 barabar prefix sums, `pre[i] == pre[j]`, ka matlab hai ki unke beech ke hisse ka jod 0 hai. Ab tak dekhe prefixes ke hash map se, isse "jod 0 wala subarray" ya "jod k wala subarray" O(n) me milta hai.

**Hal kiya udaharan 3** equilibrium wala box dhoondhta hai, phir canteen card ko din-ba-din chalata hai.
