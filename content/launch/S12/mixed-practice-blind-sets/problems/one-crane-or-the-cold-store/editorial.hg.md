## Samasya

**Kaunsi boats crane par aayengi aur kis order me, taaki machhli ka nuksaan aur bhejne ka kharcha sabse kam ho.**

```text
Input     Output
4         58
1 9 100
2 6 50
4 4 50
5 1 3
```

Boats 1, 2 aur 3 apni length ke hisaab se urgent hain, to pehle jaati hain aur 9, 18, 28 ghatti hain. Boat 4 tab hour 12 par khatam hoti aur 12 ghatti, par bhejna sirf 3 ka hai. Total 58.

## Samasya samjho

- Rakhi boat intezaar aur utarne, dono ke time me ghatti hai.
- Bheji boat ka kharcha sirf `p_i` hai.
- Crane ko khaali rakhne ki zaroorat nahi.

> **Note:** Crane ka order tumhara chunav hai, input ka order nahi.

## Hal tak pahuncho

### Example 1: do padosiyon ka swap

Boat A lo t = 10, d = 1 aur boat B t = 1, d = 10, dono rakhi. A pehle: `10 + 110 = 120`. B pehle: `10 + 11 = 21`. Sirf inhi do boats me badlav aaya.

**Kyun ye example?** Isse dikhta hai ki sirf time ya sirf cost order tay nahi karte, ratio karta hai.

### Brute force

Rakhi boats ki har set aur har order try karo. 15 boats bhi bahut zyada hain.

### Optimal

Boat `a`, boat `b` se theek pehle ho. Swap karne par total me sirf `t_b·d_a` banaam `t_a·d_b` badalta hai. To `a` pehle jaaye jab `t_a·d_b ≤ t_b·d_a`, yaani chhota `t/d` pehle. Ye order rakhi boats ki har set ke liye sahi hai. Isliye ek baar sort karo aur boats par chalo. State hai ab tak ka kul crane time, zyada se zyada 6000. Rakhne par `used` se `used + t` jaate hain aur `d·(used + t)` judta hai. Bhejne par `used` wahi rehta hai aur `p` judta hai. Jawab sabse chhoti entry hai.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-crane-or-the-cold-store-run]]

Time complexity O(n · T), T is the sum of all t hai aur extra space O(T) hai.

Aam galti: sirf isliye rakhna ki uska apna nuksaan `p` se kam hai. Wo peeche ki har boat ko bhi late karti hai.

**Pehle swap se order tay karo, phir DP se chunav.**
