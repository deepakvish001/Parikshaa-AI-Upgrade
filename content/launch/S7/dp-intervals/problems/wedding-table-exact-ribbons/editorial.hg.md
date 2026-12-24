## Samasya

**Alag families ke beech theek k non-crossing ribbon baandh kar sabse zyada khushi nikaalo.**

```text
Input     Output
4 2       14
abab
1 2 3 4
```

Families a, b, a, b aur umar 1 se 4 ke saath, ribbon 1-2 aur 3-4 se 2 + 12 = 14 milta hai. Doosra legal ribbon joda 10 deta hai, to 14 sabse achha hai.

## Samasya samjho

- Mez gol hai, par aakhri aur pehle mehmaan ke beech kaatne se crossing par koi asar nahi.
- Ribbon theek k hone chahiye.
- Kuch gintiyan bilkul nahi ban sakti.

> **Note:** Mehmaan bina ribbon ke reh sakta hai.

## Hal tak pahuncho

### Example 1: ek ribbon baaki ke raaste band karta hai

Mez ke kram me umar 9, 1, 8, 7 lo, chaar alag families aur 2 ribbon. Sabse ameer mumkin ribbon 9 aur 8 ko 72 ke liye jodta hai. Par tab 1 aur 7 uske do alag taraf hain, to doosra ribbon nahi bandh sakta. 1-2 aur 3-4 se khushi 9 + 56 = 65 hai. 1-4 aur 2-3 se 63 + 8 = 71 hai, aur yahi jawab hai.

**Kyun ye example?** Isse dikhta hai ki ek ribbon tay karta hai ki baaki kaun legal hain.

### Brute force

Mez par chalo aur har mehmaan khali rahe, ribbon khole ya aakhri band kare. Ye 3 ki power n tareeke hain, 70 mehmaanon ke liye namumkin.

### Optimal

Gol mez ko line bana do. Range me pehla mehmaan ya to khali hai, ya doosri family ke mehmaan `m` se bandha hai. Wo ribbon andar walon ko `m` ke baad walon se alag kar deta hai, aur wo kabhi nahi milte. Range ko `c` ribbon chahiye to ek lag gaya, aur baaki `c − 1` dono hisson me har tareeke se baanto. Jo ginti na bane uske liye -1 rakho. Range ki lambai ke kram me bharo.

## Code likho

Input padho, `bestRibbons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-table-exact-ribbons-run]]

Time complexity O(n^3 · k^2) hai aur extra space O(n^2 · k) hai.

Aam galti: zyada se zyada k ribbon ka best nikaalna, jisse namumkin wala case chhup jaata hai.

**Jab theek ginti maangi ho, to ginti ko state me daalo.**
