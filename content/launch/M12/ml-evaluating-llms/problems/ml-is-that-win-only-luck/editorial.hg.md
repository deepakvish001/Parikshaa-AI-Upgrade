## Samasya

**Har asli share dhoondo jo duels par fit ho, batao ki aadha unmein hai ya nahi, aur patli range ke liye baaki duels gino.**

```text
Input          Output
1              0.531295 0.888140 1 10
3 1.96 0.300   0.438494 1.000000 0 6
14 3 0         0.000000 1.000000 0 39
2 0 0
4 0 0
```

14 wins, 2 ties aur 4 losses par share 0.75 hai, aur fit hone wala sabse chhota share 0.5 se upar hai, isliye jeet asli hai.

## Samasya samjho

- Tie aadhi win jodta hai aur ek poora duel.
- `extra` aur duels ginta hai, saare duels nahi.
- Jo range pehle se kaafi patli hai, use 0 aur chahiye.

> **Note:** Tie total ko win ya loss se kam hilata hai, isliye bahut ties hon to range zaroorat se thodi chaudi hoti hai. Galti safe taraf hai.

## Hal tak pahuncho

### Example 1: do wins, koi loss nahi

$p = 1$, $n = 2$ aur `z` = 1 lo. Sira $2(1 - q)^2 = q(1 - q)$ ko solve karta hai, to $2(1 - q) = q$ aur $q = 2/3$. Range 0.667 se 1 hai.

**Kyun ye example?** Yahan root ke andar $p$ wala seedha rule 1 se 1 bolta.

### Brute force

Har sire ko aadha karte hue dhoondo, phir ek ek duel jodo. 0.01 ki width ko 160,000 duels lag sakte hain, 40,000 rivals mein se har ek ke liye.

### Optimal

Square karne par $(n + z^2) q^2 - (2np + z^2) q + np^2 = 0$ milta hai. Centre $(np + z^2/2)/(n + z^2)$ hai aur aadhi lambai $z\sqrt{np(1-p) + z^2/4}/(n + z^2)$. Aadhi lambai ke dugne ko width $w$ ke barabar rakho aur square karo: $w^2 n^2 - 2z^2(2p(1-p) - w^2) n - z^4(1 - w^2) = 0$. Aakhri term negative hai, isliye theek ek root positive hai. Use upar round karo aur khele hue duels ghata do.

## Code likho

Input padho, `luck_or_win` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Aadhe share ke saath plan karna. Safe hai par mehenga: jo helper 95 percent jeetta hai use bahut kam duels chahiye.

**Poocho ki kaunse sach data par fit hote hain, aur dono jawab quadratic se nikal aate hain.**
