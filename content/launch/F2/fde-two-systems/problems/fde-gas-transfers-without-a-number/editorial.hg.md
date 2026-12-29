## Samasya

**Receipts ko bank lines se reference se match karo, aur baaki ko amount aur paas ki date se, par sirf wahan jahan koi shak na bache.**

## Samasya samjho

Reference saboot hai. Amount aur date sirf ishaara hain: refill ka daam sabke liye same hai, to 20 customers ek hi din 90300 pay karte hain. Owner ne bata diya ki kaun si galti zyada buri hai. Khuli receipt ki keemat ek phone call hai, galat match ki keemat ek customer.

> **Note:** Kisi bhi automatic matching ke liye poocho ki galat match kitne ka padta hai aur chhoota hua match kitne ka. Usi jawab se rule ki sakhti tay hoti hai.

## Hal tak pahuncho

**Pakka saboot pehle, aur jo usse match hua woh bahar.** Agar line reference se receipt 1 ki ho chuki hai to use receipt 2 ko sirf isliye nahi de sakte ki amount same hai.

Ab maano 90300 ki 2 receipts khuli hain, aur 90300 ki 1 line hai. **Kyun ye example?** Har receipt se dekho to exactly 1 candidate hai, isliye dono wahi line le lengi, aur 1 payment 2 bills band kar dega. Shak sirf line ki side se dikhta hai. Isliye hum dono sides se ginte hain.

## Code likho

Pairs amount aur dates ki range par join se aate hain. Har pair ke saath 2 window counts khade hain, aur dono 1 hone chahiye. `pay_ref <> ''` NULL ko bhi hata deta hai, kyunki NULL <> `''` true nahi hota. Doosra tab har side se `GROUP BY` lagakar wahi paata hai.

[[code-tabs]]

## Jaancho aur seekho

Doosre sample mein 201 aur 202 ke paas wahi line 11 hai, isliye dono insaan ke paas jaate hain.

**Time complexity:** `R` receipts, `B` lines aur `K` candidate pairs ke liye lagbhag `O(R log B + K log K)`.

**Aam galtiyan:** `''` ko `''` se join karna, match ho chuki lines phir se dena, sirf 1 side se ginna, aur receipt se pehle aaya paisa le lena.
