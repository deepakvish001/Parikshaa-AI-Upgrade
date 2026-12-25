## Samasya

**Din me wo sabse lamba samay nikaalo jab har screen khaali ho, safai ko bhi busy maan kar.**

```text
Input     Output
4 100 5   15
40 50
10 20
12 18
70 90
```

Har show 5 minute badh jaata hai. Start se sort karne par gaps hain: pehle show se pehle 10, 25 aur 40 ke beech 15, 55 aur 70 ke beech 15, aur aakhir me 5.

## Samasya samjho

- Screen `s` se `e + c` tak busy rehti hai.
- Alag screens ke busy samay overlap ho sakte hain ya ek doosre ke andar ho sakte hain.
- Pehle show se pehle aur aakhri ke baad ka samay bhi ginta hai.

> **Note:** Safai `T` ke paar ja sakti hai; tab aakhir me koi khaali samay nahi hota.

## Hal tak pahuncho

### Example 1: ek lamba show jo chhote ko chhupa leta hai

50 minute ka din lo, safai nahi, aur shows 0 se 30, 5 se 10, 40 se 45. Pehle do ke baad busy end 30 hai, 10 nahi. To 40 se pehle gap 10 hai, aur shaam ka gap 5.

**Kyun ye example?** Chhota show jaldi khatam hota hai, par lamba abhi chal raha hai. Jo solution sirf pichhla show dekhta hai, wo yahan tootta hai.

### Brute force

Khaali samay sirf 0 par ya kisi busy samay ke end par shuru ho sakta hai. Har aise point ko saare shows se check karo. 40000 shows ke liye ye karib 10^9 checks hain.

### Optimal

Shows ko start se sort karo. `reach` rakho, yaani ab tak dekhi screens kab tak busy hain. Agla show `reach` ke baad shuru ho to antar ek khaali samay hai. Phir `e + c` bada ho to `reach` badhao. Loop ke baad `T - reach` se compare karo.

## Code likho

Input padho, `longestQuiet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:multiplex-quiet-repair-window-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `reach` ko maximum ki jagah aakhri show ka end rakhna, jisse doosri screen chalte hue bhi gap gin liya jaata hai.

**Start se sort karne ke baad sirf sabse door end matter karta hai.**
