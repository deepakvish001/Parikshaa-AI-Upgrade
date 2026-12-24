## Samasya

**Aise order chuno jo overlap na karein aur time par khatam hon, taaki total kamai sabse badi ho.**

```text
Input                 Output
5                     900
3 1 2 1 4
500 200 300 400 900
```

Din 1 (3 din, 500) aur phir din 4 (1 din, 400) se 900 milte hain. Din 5 ka order 4 din maangta hai, isliye fit nahi hota.

## Samasya samjho

- Din `i` par ek order hai jisme `need[i]` din ka kaam aur `pay[i]` kamai hai.
- Kaam usi din shuru hota hai.
- Din `n` ke baad bacha kaam allowed nahi.

> **Note:** Mana kiya hua customer wapas nahi aata, isliye har din ka faisla ek hi baar hota hai.

## Hal tak pahuncho

### Example 1: ek lalchane wala pehla order

need 3, 1, 1 aur pay 5, 4, 4 lo. Din 3 se best 4 hai. Din 2 se max(4, 4 + 4) = 8. Din 1 se max(8, 5 + 0) = 8. Yaani pehla order mana hota hai.

**Kyun ye example?** Pehla order sabse zyada deta hai, par use lene se fayde se zyada nuksaan hai. Greedy niyam yahan fail hota hai.

### Brute force

Har khali din se dono choice try karo aur bada lo. Ye 2^n raaste tak ho sakta hai, 100000 dino ke liye bahut zyada.

### Optimal

Jab Salma din `i` par khali hai, to aage ki kamai is baat par depend nahi karti ki pehle usne kya kiya. Ise `best[i]` kaho. Mana karne par `best[i + 1]`. Lene par `pay[i] + best[i + need[i]]`, ye tabhi allowed hai jab `i + need[i]` zyada se zyada `n` ho (din 0 se gine hue). Aakhri din se peeche bharo, `best[n] = 0`. Jawab `best[0]` hai.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-orders-that-block-days-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khali hote hi order le lena, ya wo order chhod dena jo theek aakhri din par khatam hota hai.

**Jab aaj ka choice aage chhalaang lagwaye, to ant se solve karo.**
