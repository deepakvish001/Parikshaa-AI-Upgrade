## Samasya

**Har actor aur role ke liye batao ki sabse zyada roles bharne wali castings me wo hamesha, kabhi-kabhi ya kabhi nahi aata.**

```text
Input   Output
4 3 4   SSAN
1 1     ASS
2 1
3 2
3 3
```

Zyada se zyada do roles bharte hain. Actors 1 aur 2 ek hi role chahte hain, to dono kabhi-kabhi bahar hain. Actor 3 hamesha andar hai, aur actor 4 ke paas koi role nahi.

## Samasya samjho

- Full casting matlab maximum matching.
- `A` matlab koi full casting use bahar nahi chhodti.
- `N` sirf tab jab koi pair hi nahi, kyunki har pair ko kisi full casting me laaya ja sakta hai.

> **Note:** Tumhare code ne jo casting nikaali wo kai me se ek hai, to usme hona kuch saabit nahi karta.

## Hal tak pahuncho

### Example 1: swaps ki chain

Actors 1, 2, 3 aur roles 1, 2. Actor 1 role 1 karta hai, actor 2 role 2, actor 3 sirf role 1 kar sakta hai. Role 1 actor 3 ko do: actor 1 bahar hai, aur agar actor 1 role 2 bhi kar sakta ho to uski jagah actor 2 bahar ho sakta hai.

**Kyun ye example?** Isse dikhta hai ki ek bahar wala actor door wale actors ko bhi bahar karwa sakta hai.

### Brute force

Har casting banana exponential hai, aur 4000 vertices me se har ek ko hata kar dobara matching bhi bahut slow hai.

### Optimal

Ek maximum matching nikaalo. Unmatched actors se shuru karo. Jo role wo kar sakte hain wahan jao, phir us role wale actor par. Role de dene se size wahi rehta hai, to har pahunche hue actor ko bahar rakha ja sakta hai. Jo actor bahar reh sakta hai wo isi raaste se hamesha milta hai. Yahi search unmatched roles se bhi chalao. Har side ke liye ek search kaafi hai.

## Code likho

Input padho, `castingChances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:always-sometimes-never-gets-a-run]]

Time complexity O((n + m) · k) hai aur extra space O(n + m + k) hai.

Aam galti: sirf actors se search karna aur raaste ke roles ko unsure maan lena. Wo roles asal me hamesha bharte hain.

**Ek matching, phir do alternating searches.**
