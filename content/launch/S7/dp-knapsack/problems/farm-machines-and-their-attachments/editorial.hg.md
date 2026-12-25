## Samasya

**`B` ke andar machines aur unke attachments khareedo taaki fayda sabse zyada ho.**

```text
Input    Output
4 4 10   80
4 10
5 30
2 5
3 0
1 3 40
1 3 30
2 4 20
4 2 25
```

Machine 1 aur uske do attachments theek 10 ke hain aur 80 dete hain, machine 2 wale har plan se zyada.

## Samasya samjho

- Har saamaan zyada se zyada ek baar.
- Attachment ko uski machine chahiye, machine ko kuch nahi.
- Machine ka fayda 0 ho tab bhi use lena sahi ho sakta hai.

> **Note:** Attachment ki choice uski machine ki choice par tiki hai.

## Hal tak pahuncho

### Example 1: ek machine jo sirf darwaza hai

Budget 5. Machine 1 ka daam 3, fayda 0, aur uska attachment 2 ka, 20 wala. Machine 2 ka daam 5, fayda 12. Machine 1 attachment ke saath 20 deti hai, jo 12 se zyada hai.

**Kyun ye example?** Kamzor machine chhodne wala niyam jawab kho dega.

### Brute force

Har saamaan ke liye lo ya chhodo try karo aur niyam todne wale plan hata do. 1000 saamaan par ye namumkin hai.

### Optimal

Machines ek ek karke lo. `best[c]` ab tak ki machines ka jawab hai. Agli machine ke liye `take` banao, jahan `take[x]` ka matlab hai machine ka paisa de diya aur `x` aur paisa pichhli machines aur iske attachments me laga. Ye `best[x]` plus machine ke fayde se shuru hota hai. `take` par iske attachments ka 0/1 loop chalao. Phir `best[c]` apne aur `take[c - cost]` me se bada ban jaata hai. Har saamaan zyada se zyada 5000 budgets par ek baar chalta hai.

## Code likho

Input padho, `bestGain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farm-machines-and-their-attach-run]]

Time complexity O((n + m) · B) hai aur extra space O(B + m) hai.

Aam galti: har attachment ko machine ke saath alag group banana. Tab do attachments machine ka paisa do baar dete hain.

**Jin items ko parent chahiye, pehle parent ka daam do, phir uske children azaadi se chuno.**
