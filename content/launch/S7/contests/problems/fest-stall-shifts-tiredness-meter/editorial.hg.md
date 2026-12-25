## Samasya

**Har slot me kaam ya aaram aise chuno ki meter k se upar na jaaye aur pay sabse zyada ho.**

```text
Input         Output
5 2           25
3 4 10 12 2
```

k = 2 par teen slots lagataar kaam nahi kar sakte. Best plan doosre slot me aaram karke 10 aur 12 leta hai.

## Samasya samjho

- Kaam meter me 1 jodta hai, aaram 2 ghatata hai par 0 par rukta hai.
- Limit har slot ke baad lagti hai, aur ant ki value se farq nahi padta.
- Pays badi hain, to totals 64-bit me chahiye.

> **Note:** Meter slots ki ginti se upar ja hi nahi sakta, to k ko n tak kaat sakte ho.

## Hal tak pahuncho

### Example 1: ek chhoti raat

k = 1 aur pays 6, 9, 5 lo. Slot 1 ke baad: meter 0 par 0, meter 1 par 6. Slot 2 ke baad: dono se aaram karke meter 0 par 6, aur meter 0 se kaam karke meter 1 par 9. Slot 3 ke baad: meter 0 par 9, meter 1 par 6 + 5 = 11. Jawab 11.

**Kyun ye example?** Greedy 9 chunta to sirf 9 milta, jabki 6 aur 5 milkar 11 dete hain.

### Brute force

Har slot me kaam ya aaram try karo. Ye 2^n plans hain, 2000 slots par namumkin.

### Optimal

Same meter value wale do alag past ka future same hai, to sirf bada paisa matter karta hai. Har meter value t ke liye `best[t]` rakho. Har slot me aaram `best[t]` ko `max(0, t-2)` par le jaata hai, aur kaam, agar `t < k` ho, to pay jod kar `t+1` par. Ant me sabse badi entry jawab hai. Ye karib 4 million steps hain.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-stall-shifts-tiredness-me-run]]

Time complexity O(n · min(n, k)) hai aur extra space O(min(n, k)) hai.

Aam galti: sabse ameer slots pehle lena, ya aaram karte waqt meter 1 wali states kho dena.

**Sirf wahi yaad rakho jo future tay karta hai, aur uska best value rakho.**
