## Samasya

**Zyada se zyada `L` decimetre kapde me, har design ke jitne chahe bags, sabse zyada paise.**

```text
Input   Output
4 10    130
4 50
3 40
6 70
9 100
```

3, 3 aur 4 decimetre ke bags poora kapda lete hain aur 130 kamate hain. 9 decimetre wala bag lene par sirf 100 milte hain.

## Samasya samjho

- Ek design kitni bhi baar use ho sakta hai.
- Kapda bach sakta hai.
- Koi design fit na ho to 0 print karo.

> **Note:** Copies ki koi limit nahi hai, isliye item ko ek baar lene ya chhodne wali baat nahi; sirf ye matter karta hai ki kitna kapda bacha hai.

## Hal tak pahuncho

### Example 1: do designs aur 8 decimetre

Designs lo (3 dm, 5) aur (5 dm, 9). Sirf pehle design se lengths 3 se 5 par 5 hai aur 6 se 8 par 10. Ab doosra jodo: length 5 par 9 ho jaata hai, aur length 8 par `best[3] + 9` = 14.

**Kyun ye example?** Best jawab do designs ko milata hai, isse pata chalta hai ki ek hi design repeat karna kaafi nahi.

### Brute force

Har design ko agla bag maan kar bache kapde par recurse karo. Bags ki lists `L` ke saath exponential badhti hain.

### Optimal

`best[x]` ko `x` decimetre se sabse zyada kamai maano. Har design ke liye, kapda `w` aur pay `p`, `x` ko `w` se `L` tak chalao aur `best[x]` ko `best[x]` aur `best[x - w] + p` me se bada rakho. Seedha chalne par `best[x - w]` me ye design pehle se ho sakta hai, aur yahi copies allow karta hai.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-bags-from-cloth-run]]

Time complexity O(n · L) hai aur extra space O(L) hai.

Aam galti: ek copy wale sawaal ka loop copy karke `x` ko ulta chalana. Tab har design sirf ek baar use hota hai.

**Seedha loop matlab copies allowed; ulta loop matlab ek copy.**
