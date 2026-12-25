## Samasya

**Kam se kam n/(k+1) tiles chuno taaki koi chuni tile k chuni tiles ka jod na ho.**

```text
Input            Output
7 2              3
3 9 4 12 5 7 8   3 5 7
```

Kam se kam 7 / 3 tiles chahiye, yaani 3. Do chuni tiles ke jod 6, 8, 10, 12, 14 hain, aur inme se koi chuna nahi gaya.

## Samasya samjho

- Jod me ek tile dobara aa sakti hai, isliye `x` aur `k · x` kabhi saath nahi aate.
- Numbers kuch bhi ho sakte hain, isliye sirf sorting ya parity kaafi tiles ka vaada nahi kar sakti.
- Bada set chalega, chhota nahi.

> **Note:** `P = 2^31 - 1` 10^9 se bada prime hai, isliye koi tile modulo `P` 0 nahi hai. Do remainders ke product ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: k = 2, P = 11, tiles 1, 2, 4, 8

Interval 11/3 se 22/3 hai, yaani remainders 4 se 7. `r = 1` me sirf tile 4 bachti hai, par do tiles chahiye. `r = 3` me remainders 3, 6, 1, 2 hain, phir ek hi. `r = 5` me 5, 10, 9, 7 hain, aur tiles 1 aur 8 bachti hain.

**Kyun ye example?** Isse dikhta hai ki ek try fail ho sakti hai aur hum bas dobara try karte hain.

### Brute force

Har tile ko lo ya chhodo. Ye `n` me exponential hai.

### Optimal

Maano `I` me `P/(k²-1)` aur `kP/(k²-1)` ke theek beech ke remainders hain. Inme se `k` ka jod `kP/(k²-1)` aur `P + P/(k²-1)` ke beech hai, isliye modulo `P` wo kabhi `I` me nahi aata. Sachcha jod `r` se multiply karne ke baad bhi modulo `P` sachcha rehta hai. Isliye jin tiles ka `tile · r mod P` `I` me hai, wo safe hain. Random `r` ke liye har tile har nonzero remainder par barabar baar girti hai, aur `I` me kam se kam `1/(k+1)` hissa hai. Average me kam se kam `n/(k+1)` tiles bachti hain, to koi `r` zaroor achha hai. Random try karo aur gino.

## Code likho

Input padho, `safeTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:number-tiles-no-sum-inside-run]]

Time complexity O(n) for each try, a few tries on average hai aur extra space O(n) hai.

Aam galti: `k = 3` me bhi beech ka tihai hissa lena. `P/3` ke paas ke teen remainders ka jod karib `P` hai, par `P/2` ke paas ke teen wapas `P/2` par aa jaate hain.

**Average kaafi achha ho to achha chunav hota hai, aur random tries use dhoondh leti hain.**
