## Samasya

**Queues har minute stations ki range par badalti hain aur 0 se neeche nahi jaati. Ek window ke wo minute gino jinke baad ek station ki queue khaali hai.**

```text
Input       Output
4 5 1 3 1   4
2 3 5 0     5
1 3 -4      3
2 4 1
1 3 -4
2 2 -3
3 4 2
2 1 5
1 1 5
2 3 5
```

Station 2 par shuru me 3 log hain. Minute 1 me 4 tak log ja sakte hain, to queue khaali hai. Minute 2 me ek insaan aata hai aur minute 3 me chala jaata hai. Uske baad koi nahi aata.

## Samasya samjho

- Sawaal ek station aur minutes ki ek range ka hai.
- Jo minute station ko nahi chhoote wo bhi gine jaate hain jab tak queue khaali hai.

> **Note:** `s` se pehle ka itihaas zaroori hai, kyunki wahi tay karta hai ki window shuru hone par kitne log khade hain.

## Hal tak pahuncho

### Example 1: bina ruke running totals

Queue 2 se shuru hoti hai, aur badlav -5, +2, -1, -1 hain. Asli queue 0, 2, 1, 0 hai. Seedhe totals -5, -3, -4, -5 hain. Bar -2 hai. Minute 1 usse neeche hai. Minute 2 aur 3 sabse neeche ke total -5 se upar hain. Minute 4 uske barabar hai. To khaali minute 1 aur 4 hain.

**Kyun ye example?** Aakhri minute dikhata hai ki barabar ka low bhi gina jaata hai.

### Brute force

Har sawaal ke liye station ka din chalao. Ye 50000 · 40000 = 2 billion minute hain.

### Optimal

Stations par chalo aur minutes par segment tree rakho. Minute station `l` par value `v` ke saath aata hai aur station `r` ke baad value 0 leta hai. Queue theek tab khaali hai jab seedha total `-a_p` se aur pehle ke saare totals se zyada na ho. Har block apna jod, apna sabse neeche ka total, aur left half ke baad right half me aise lows ki ginti rakhta hai. Kisi bar ke neeche block ke lows ginne ke liye left half dekho. Agar wo bar tak nahi pahunchta, to right jao. Warna rakhi hui ginti jodo aur left jao. Ye ek hi raasta hai, to ek update `log² m` leta hai.

## Code likho

Input padho, `emptyMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:empty-metro-queue-minutes-run]]

Time complexity O(m log² m + k log² m + n) hai aur extra space O(n + m + k) hai.

Aam galti: rakhi hui ginti tab bhi jodna jab left half bar se upar rehta hai.

**Pehle poocho ki sawaal kis axis par lamba hai, aur tree wahin rakho.**
