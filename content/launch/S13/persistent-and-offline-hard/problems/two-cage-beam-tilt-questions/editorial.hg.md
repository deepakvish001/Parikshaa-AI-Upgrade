## Samasya

**Har plan me crates `l..r` order me load karo, tilt ko `-k..k` me rakho, aur ant me 0 ke jitna paas ho sake utna paas pahuncho.**

```text
Input       Output
5 3 4       1
3 2 4 3 1   1
1 5 0       2
3 4 2
4 5 0
```

Plan 2 tilt 2 se shuru hota hai. Weight 4 sirf right me ja sakta hai, to tilt -2 hota hai. Phir weight 3 se 1 banta hai (ya -5, jo beam tod deta hai). Jawab 1 hai.

## Samasya samjho

- Sirf `2k + 1 ≤ 61` tilts legal hain, isliye tilts ka set ek 64-bit number me aa jaata hai.
- Limit har crate ke baad lagti hai, sirf ant me nahi.
- `-1` ka matlab hai ki possible tilts ka set khaali ho gaya.

> **Note:** Ek crate kuch tilts hata sakta hai. Isliye prefix results ko ek doosre me se ghataya nahi ja sakta.

## Hal tak pahuncho

### Example 1: bada tilt bhi kaam aata hai

`k = 10`, weights 3, 4, 17 aur start 0 lo. 3 ke baad tilt 3 ya -3 hai. 4 ke baad 7, -1, 1 ya -7. Weight 17 ko kam se kam 7 size ka tilt chahiye: 7 - 17 = -10. Jawab 10 hai.

**Kyun ye example?** Har baar 0 ki taraf jaane se 17 wale crate se pehle tilt 1 hota hai, aur beam toot jaata hai. Saare tilts rakhne padte hain.

### Brute force

Har plan ke har crate me se tilts ka set guzaaro. Ye `n · q`, yaani karib 3 billion steps hai.

### Optimal

Line ko beech se kaato. Cut se left me ek ek crate chalo aur us point ke har tilt ke liye wo mask rakho ki cut par kaun se tilts mil sakte hain. Right me bhi aise hi chalo. Ek crate bas rows `s - w` aur `s + w` ko jodta hai. Cut paar karne wala plan apne start ka mask aur apne aakhri point ke masks leta hai; common bit wala sabse paas ka final tilt jeetta hai. Baaki plans poore ek half me hain, to wahan yahi dohrao. Har level ka kharcha `n · k` hai, aur karib 17 levels hain.

## Code likho

Input padho, `smallestTilt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cage-beam-tilt-questions-run]]

Time complexity O((n log n + q) · k) hai aur extra space O(n · k) hai.

Aam galti: 32-bit `1` ko shift karna. `k` 15 se upar ho to bits aapas me takra jaate hain.

**Jab step undo na ho sake, to beech se kaato aur bahar ki taraf badho.**
