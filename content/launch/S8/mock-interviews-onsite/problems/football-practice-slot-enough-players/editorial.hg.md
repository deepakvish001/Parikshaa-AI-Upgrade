## Samasya

**Wo pehle d minute dhoondho jinme har waqt kam se kam k players free hon.**

```text
Input          Output
3 2 30 120 3   60
1 0 40
2 20 60
3 50 90
```

20 se 40 aur 50 se 60 par do busy players din ko todte hain, aur pehla kaafi lamba stretch 60 se shuru hota hai.

## Samasya samjho

- Busy time me minute `a` shaamil hai, minute `e` nahi.
- Kam se kam `k` free matlab zyada se zyada `n − k` busy.
- Alag minute par free players alag ho sakte hain.

> **Note:** Aakhri busy time ke baad wala stretch T tak chalta hai aur wo bhi gina jaata hai.

## Hal tak pahuncho

### Example 1: kai tukdon se bana stretch

Do me se ek player chahiye. Ek 0 se 4 busy ho aur doosra 4 se 9. Har minute koi free hai, to 8 minute ki drill 0 se shuru hoti hai, chahe minute 4 par busy player badal jaaye.

**Kyun ye example?** Isse dikhta hai ki badlav ka point apne aap achha stretch khatam nahi karta.

### Brute force

Sabse pehla start 0 hai ya wo pal jab koi free hota hai. Har ek try karo aur window ke saare points par busy players gino. 30000 busy times par ye ek billion se bahut zyada checks hain.

### Optimal

Har busy time ko `a` par +1 aur `e` par −1 banao aur sort karo. Do padosi pal ke beech busy ginti nahi badalti. Wo `n − k` se upar ho to achha stretch us tukde ke right end se dobara shuru hota hai. Warna stretch badhta hai, aur length `d` hote hi uska start lautao. T ko aakhri pal banakar jodo taaki shaam bhi check ho.

## Code likho

Input padho, `earliestSlot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:football-practice-slot-enough-run]]

Time complexity O(b log b) hai aur extra space O(b) hai.

Aam galti: d lambai ka ek hi tukda maangna, jabki lagataar kai achhe tukde bhi chalte hain.

**Sirf wo pal dekho jahan ginti badalti hai, aur achhe stretch ka start saath rakho.**
