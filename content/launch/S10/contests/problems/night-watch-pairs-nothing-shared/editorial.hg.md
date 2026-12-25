## Samasya

**Scouts ke wo pairs gino jinka patrol, tent aur school teeno alag hain.**

```text
Input   Output
4       4
1 1 1
2 2 2
1 1 3
3 2 4
```

Kul 6 pairs hain. Ek ka patrol same hai, do ka tent, kisi ka school nahi, aur ek ka patrol aur tent dono. To jawab 6 − 3 + 1 = 4.

## Samasya samjho

- Pair kharab hai agar teen me se kam se kam ek field par barabar hai.
- Ek kharab pair do ya teen fields par barabar ho sakta hai, to use do baar nahi ghatana.
- Values sirf labels hain: patrol 3 aur tent 3 ka aapas me koi rishta nahi.

> **Note:** 40000 scouts me karib 800 million pairs hain, sab par jaana bahut mehenga hai.

## Hal tak pahuncho

### Example 1: teen scouts aur bahut saari sharing

Scouts (1,5,5), (1,5,8) aur (2,5,8) lo. Saare 3 pairs ka tent same hai. 3 se shuru. Patrol ke 1, tent ke 3 aur school ke 1 ghatao: −2. Patrol-tent ka 1, patrol-school ka 0 aur tent-school ka 1 wapas jodo: 0. Teeno fields par koi pair barabar nahi, to jawab 0.

**Kyun ye example?** Yahan har pair kharab hai, aur do pairs do wajah se, isliye wapas jodna saaf dikhta hai.

### Brute force

Saare pairs check karo. Sahi hai par karib 800 million checks lagte hain.

### Optimal

Fields ka koi set chuno aur barabar values ko ek group me daalo. c scouts ka group c(c−1)/2 pairs deta hai jo us set par barabar hain. Ye sabhi 8 sets ke liye karo, khaali set samet jo saare pairs deta hai. Set ka size even ho to jodo, odd ho to ghatao.

## Code likho

Input padho, `watchPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-watch-pairs-nothing-shar-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: teeno values ko chhote factor se ek key me jodna, jisse alag triples barabar dikhte hain.

**"Kuch bhi share nahi" ginne ke liye har set ka "ye share hai" gino aur set size ke saath sign badlo.**
