## Samasya

**Batao ki baar baar kaat kar aur parts swap karke `s` se toran `t` ban sakta hai ya nahi.**

```text
Input   Output
abc     YES
bca
```

`abc` ko `a` aur `bc` me kaata jaata hai. Unhe swap karne se `bca` banta hai, to jawab `YES` hai.

## Samasya samjho

- `s` Meena ke haath wala toran hai aur `t` stage wala.
- Har cut se do parts bante hain, aur har part alag se sambhala jaata hai.
- Swap sirf dono parts ka kram badalta hai, unke andar ke letters kabhi nahi.

> **Note:** Pehla cut tay kar deta hai ki har part ko `t` ka kaunsa block banna hai. Isliye problem apni hi chhoti copies me toot jaati hai.

## Hal tak pahuncho

### Example 1: chaar jhandiyan jinme do swap chahiye

`s = pqrs` aur `t = srpq` lo. `s` ko `pq` aur `rs` me kaato aur swap karo: `t` me `rs` pehle aana chahiye, `sr` ki shakal me, aur uske baad `pq`. `sr` yaani `rs` ki dono jhandiyan swap, aur `pq` waisa hi. To jawab yes hai.

**Kyun ye example?** Upar wala swap aur ek part ke andar wala swap alag alag chune jaate hain, jo sirf pehla cut dekhne se chhoot jaata.

### Brute force

Har cut dono tareeke se try karo aur har part ko shuru se solve karo. Tukdon ka wahi joda anginat baar solve hota hai, to 30 jhandiyon me bahut der lagti hai.

### Optimal

Lagbhag 30 lengths, `s` me 30 starts aur `t` me 30 starts hi hain. Har ek ke liye ek yes ya no store karo. Tukda yes hai agar kisi cut par dono parts seedhe match hon, ya ulte: `s` ka left part `t` ke tukde ke aakhri hisse se. Chhoti lengths pehle bharo.

## Code likho

Input padho, `canRetie` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-toran-cut-and-swap-run]]

Time complexity O(n^4) hai aur extra space O(n^3) hai.

Aam galti: sirf letter counts milaana. `rgby` aur `gyrb` me letters same hain, phir bhi ye namumkin hai.

**Jab koi operation string ko do me kaat kar dono par chalta hai, to state ek length aur do starts rakho.**
