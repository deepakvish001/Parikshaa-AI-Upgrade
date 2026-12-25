## Samasya

**Block moves aur reversal ke beech row sambhalo, aur blocks ke alternating sum batao.**

```text
Input       Output
5 6         15
8 3 5 2 7   -1
3 1 5       2
2 1 4       0
3 1 5
3 2 3
1 1 2 3
3 1 4
```

Pehla check bina chhedi row dekhta hai. Jagah 1 se 4 palatne ke baad wahi paanch folios 15 ki jagah -1 dete hain.

## Samasya samjho

- Move ek block nikaalta hai aur bache folios me `p` ke baad wapas rakhta hai.
- Check kiye block ke pehle folio se signs naye sire se shuru hote hain.
- Har jagah abhi wali row ki hai.

> **Note:** Sign jagah ka hota hai, folio ka nahi. Khiskaya hua folio apna sign badal sakta hai.

## Hal tak pahuncho

### Example 1: do tukde jodna

Tukde 6 2 1 aur 4 3 lo. Unke hisaab 5 aur 1 hain. Jodne par row 6 2 1 4 3 hai. Left tukde me 3 folios hain, to right tukda minus se shuru hota hai: 5 - 1 = 4. Sach me 6 - 2 + 1 - 4 + 3 = 4.

**Kyun ye example?** Left tukda odd length ka hai, yahi wo case hai jahan right hisaab ghatana padta hai.

### Brute force

List rakho aur har move par dobara banao. Har check apne block par chalta hai. 60000 folios aur 30000 kaam me ye karib 10^9 steps hain.

### Optimal

Folios ko subtree size se jagah ke order wale treap me rakho. Koi bhi block do split door hai, aur tukdon ka koi bhi kram kuch merges hai. Jis node ke left subtree ka size s ho, uska hisaab s even hone par `left + v - right` aur odd hone par `left - v + right` hai. Reversal lazy mark hota hai. Odd length ka tukda palatne par hisaab wahi rehta hai, even length par negate hota hai, to mark lagte hi node sahi ho jaata hai.

## Code likho

Input padho, `alternatingReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:palm-leaf-plus-minus-tally-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: reversal mark karke bhool jaana ki us tukde ke stored hisaab ka sign turant badal sakta hai.

**Aggregate treap me tab baithta hai jab do tukde jodna aur ek tukda palatna sirf stored numbers se ho jaaye.**
