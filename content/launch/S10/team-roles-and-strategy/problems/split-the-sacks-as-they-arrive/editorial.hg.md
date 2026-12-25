## Samasya

**Har arrival ke baad saare lots do members me aise baanto ki baad wala jitna jaldi ho khatam kare.**

```text
Input     Output
4         3 2
2 6 3 1   2 1
6 2 3 5   7 2
          4 1
```

Teen lots par lot 1 Meera ke liye accha hai aur lot 2 Kabir ke liye; lot 3 aadha aadha karne se dono 7/2 par khatam karte hain.

## Samasya samjho

- Lot ka koi bhi fraction allowed hai.
- Dono members saath saath kaam karte hain.
- Har arrival par naya plan banta hai.

> **Note:** Best plan me dono ek saath khatam karte hain, warna thoda kaam idhar se udhar ho sakta tha.

## Hal tak pahuncho

### Example 1: kaun kya le

Lot A me Meera ko 2 aur Kabir ko 8 minute, lot B me Meera ko 6 aur Kabir ko 3 minute lagte hain. Meera A, Kabir B: 2 aur 3 minute. Barabar karne ke liye B ka hissa `y` Meera ko do: 2 + 6y = 3 − 3y, to y = 1/9 aur dono 8/3 minute kaam karte hain.

**Kyun ye example?** Isse dikhta hai ki sirf ek lot baantna padta hai.

### Brute force

Har shared lot aur baaki ka har batwara try karna lagbhag n² · 2^n kaam hai.

### Optimal

Lots ko `a / b` se sort karo. Is order me pehle wala lot Kabir ke mukable Meera ke liye sasta hai, to Meera prefix leti hai aur Kabir baaki, ek lot baanta jaata hai. `S` ko saare lots par Kabir ke minute maano. Shared lot pehla wo hai jahan `a + b` ka prefix sum `S` tak pahunche. Usse pehle `a` aur `b` ke sums `A` aur `B` hon to time `(A · b + a · (S − B)) / (a + b)` hai. Ranks poore input se pata hain, to Fenwick tree dono sums rakhta hai aur ek descent shared lot deta hai. gcd se reduce karo.

## Code likho

Input padho, `splitTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:split-the-sacks-as-they-arrive-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf Meera ke minute se sort karna. Kabir ke saath ratio matter karta hai.

**Baanta ja sakne wala kaam: ratio se order karo, aur sirf ek cheez tootti hai.**
