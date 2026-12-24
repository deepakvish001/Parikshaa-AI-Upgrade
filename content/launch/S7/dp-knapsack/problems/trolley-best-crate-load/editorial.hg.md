## Samasya

**Aise crates chuno jinka kul vazan `W` se zyada na ho aur kul price sabse badi ho.**

```text
Input   Output
4 7     90
5 60
3 40
4 50
2 15
```

3 kg aur 4 kg wale crates theek 7 kg lete hain aur 90 rupaye laate hain. Fit hone wala koi aur set isse zyada nahi laata.

## Samasya samjho

- Har crate zyada se zyada ek baar use hota hai.
- Load `W` se kam reh sakta hai; poora bharna zaroori nahi.
- Kuch bhi fit na ho to jawab 0 hai.

> **Note:** Crates 100 tak hain, isliye har set try karna impossible hai. Limit `W` chhoti hai, aur hum usi ka fayda uthate hain.

## Hal tak pahuncho

### Example 1: teen crates aur 6 kg ki limit

Crates lo (4 kg, 9), (3 kg, 7) aur (3 kg, 6). Shuru me har limit par 0. Pehle crate ke baad limits 4 se 6 par 9 hai. Doosre ke baad limit 3 par 7 hai aur limits 4 se 6 par ab bhi 9. Teesre ke baad limit 6 par 7 + 6 = 13.

**Kyun ye example?** Yahan sabse badi price wala crate jawab me hai hi nahi, isliye use pehle uthana fail hota hai.

### Brute force

Crates ke saare sets try karo aur fit hone walon me se best rakho. 100 crates ke karib 10^30 sets hote hain.

### Optimal

`best[room]` ko ab tak dekhe crates se, `room` tak ke vazan me, sabse badi price maano. Naye crate ka vazan `w` aur price `p` ho to ya use chhodo, `best[room]`, ya lo, `best[room - w] + p`. Ek hi array kaafi hai agar `room` `W` se `w` tak ulta chale, kyunki tab `best[room - w]` me abhi bhi is crate se pehle wali value hoti hai.

## Code likho

Input padho, `bestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-best-crate-load-run]]

Time complexity O(n · W) hai aur extra space O(W) hai.

Aam galti: `room` ko `w` se `W` tak seedha chalana. Tab isi crate ke liye abhi likhi value dobara padhi jaati hai aur crate do baar load ho jaata hai.

**Har item ek hi baar lena ho to capacity loop ulta chalao.**
