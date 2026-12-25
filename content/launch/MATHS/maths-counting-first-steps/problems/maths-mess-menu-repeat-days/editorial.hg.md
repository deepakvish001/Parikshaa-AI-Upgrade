## Samasya

**Aise dinner plans gino jinme do padosi dinon par ek hi dish ho.**

```text
Input   Output
4 3     57
```

Saare plans 3 × 3 × 3 × 3 = 81 hain. Bina kisi repeat wale 3 × 2 × 2 × 2 = 24. Jawab 57.

## Samasya samjho

- Plan me kram mayne rakhta hai: din 1 aur din 2 badal do to alag plan.
- Ek dish kisi bhi din dobara ban sakti hai.
- Kahin bhi ek repeat shikayat ke liye kaafi hai.

> **Note:** Ek dish aur do ya zyada din hon to har plan me repeat hai, isliye jawab 1.

## Hal tak pahuncho

### Example 1: teen din aur do dishes

Dishes A aur B, 3 din, kul 8 plans. Sirf ABA aur BAB me padosi din kabhi same nahi. To 6 plans ki shikayat hogi.

**Kyun ye example?** List chhoti hai, to ghatana haath se jaanch sakte ho.

### Brute force

Saare `k^n` plans banao aur har padosi jodi jaancho. 100000 din par ye namumkin hai.

### Optimal

Plans do alag groups me bat jaate hain: padosi repeat wale aur bina repeat wale. To pehla group saare me se doosra ghatane par milta hai. Saare plans `k` ko `n` baar multiply karne se. Bina repeat me din 1 ke `k` choices hain aur har agle din ke `k − 1`, kyunki sirf kal ki dish mana hai. Har step par remainder ke saath multiply karo, phir ghatao aur modulus jodo taaki nateeja negative na ho.

## Code likho

Input padho, `countRepeatPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-menu-repeat-days-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: repeat wali jodiyon ko ek ek karke ginna, jisse kuch plans do baar gine jaate hain, ya negative remainder print karna.

**Jab "kam se kam ek" mushkil ho, to "ek bhi nahi" gino aur ghatao.**
