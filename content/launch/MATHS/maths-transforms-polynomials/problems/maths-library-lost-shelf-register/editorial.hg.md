## Samasya

**Wo lexicographically sabse chhota register nikaalo jiske pair counts list c hain.**

```text
Input           Output
7               0 0 2 1 0 0 0
0 0 0 0 4 4 1
```

List chaar zero se shuru hoti hai, to register class 0 aur 1 me khaali hai. Class 2 me 2 kitabein hain, jo 4 ka chhota root hai, aur class 3 me 1, kyunki 2·2·1 = 4.

## Samasya samjho

- `c` register ko polynomial maan kar uska square hai, `n` terms ke baad kaata hua.
- Saara hisaab modulo 998244353 hai.
- Lexicographic order do roots me se ek chunta hai aur free classes me 0 bharta hai.

> **Note:** Square sirf even jagah se shuru ho sakta hai, aur sirf aise number se jo khud square ho.

## Hal tak pahuncho

### Example 1: der se shuru hone wali shelf

`n = 5` aur `c = 0 0 1 2 3` lo. Pehla non-zero index 2 par hai, to register class 1 se value 1 ke saath shuru hota hai. Index 3 kehta hai 2·a[2] = 2, to a[2] = 1. Index 4 kehta hai 2·a[3] + 1 = 3, to a[3] = 1. Class 4 paanch counts me se kisi ko nahi chhooti.

**Kyun ye example?** Ek chhoti list me shift, tay values aur free class teeno dikhte hain.

### Brute force

Agle count ki equation se register ki ek value ek baar me nikaalo. 40000 values ke liye ye karib 800 million multiplications hai.

### Optimal

Pehla non-zero index `t` dhoondo. Wo even hona chahiye aur `c[t]` ka root hona chahiye, jo Tonelli-Shanks se milta hai. `t` se aage ki list ko `b` kaho. Agar `r` ka square `m` terms tak `b` hai, to `(r + b/r)/2` ka square `2m` terms tak `b` hoga, kyunki error square ho jaata hai. Har step me ek series inverse aur ek product number theoretic transform se chahiye, to total `O(n log n)` hai. `r` ko jagah `t/2` par rakho aur baaki zero chhodo.

## Code likho

Input padho, `recoverShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-lost-shelf-regis-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki pehla count non-zero hai, ya 1 hai. Wo aasaan roop hai, aur yahan fail hota hai.

**Pehle zero hatao, phir Newton kaam karta hai.**
