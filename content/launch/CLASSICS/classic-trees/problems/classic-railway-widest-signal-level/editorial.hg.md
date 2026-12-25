## Samasya

**Row ki sabse badi width batao, andar ke khaali slots gin kar.**

```text
Input   Output
6       4
2 3
4 0
0 5
6 0
0 0
0 0
```

Row 3 me junctions slot 0 aur 3 me hain. Slot 1 aur 2 khaali hain par gine jaate hain, to width 4 hai.

## Samasya samjho

- Width aakhri slot minus pehla slot plus 1 hai, junctions ki ginti nahi.
- Sirf rows ka matlab hai. Alag rows ke do junctions kabhi nahi milaye jaate.
- Aakhri jawab chhota hai, par gehre map me asli slot numbers ko hazaron bits chahiye.

> **Note:** Sirf ek row ke andar ke fark chahiye, isliye poori row se koi bhi common value ghatayi ja sakti hai.

## Hal tak pahuncho

### Example 1: badhta hua gap

Upar A, left me B aur right me C rakho. B ko sirf left child D do aur C ko sirf right child E. Tab D slot 0 aur E slot 3 me hai, to us row ki width 4 hai. D ka left child aur E ka right child slot 0 aur 7 me honge, width 8.

**Kyun ye example?** Utne hi junctions se gap neeche jaate hue row ko bahut chauda kar deta hai.

### Brute force

Exact slots big integers me rakho, aur har row ke liye saare junctions dekho. 30000 rows ke map me 900 million baar dekhna padta hai.

### Optimal

Map ko row by row left se right chalo. Row ke pehle aur aakhri item se width milti hai. Agli row banane se pehle is row ka pehla slot har slot se ghata do, taaki agli row zero ke paas se shuru ho. Width 2·10^9 tak hai, to naye slots 4·10^9 se kam rehte hain, jo 64-bit integer me aate hain. Har junction ek hi baar dekha jaata hai.

## Code likho

Input padho, `widestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-railway-widest-signal-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bina shift kiye 32-bit slots ya floating numbers use karna. Chhote trees par chalta hai aur gehre patle tree par fail hota hai.

**Positions poore tree ke nahi, row ke hisaab se rakho.**
