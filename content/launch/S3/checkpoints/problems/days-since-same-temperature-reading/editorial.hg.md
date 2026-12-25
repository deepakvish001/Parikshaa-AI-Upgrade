## Samasya

**Har din ke liye batao ki wahi reading pichhli baar kitne din pehle aayi thi.**

```text
Input               Output
6                   -1 -1 2 1 -1 4
31 28 31 31 25 28
```

Readings 31 28 31 31 25 28 par -1, -1, phir baad ke 31 ke liye 2 aur 1, 25 ke liye -1 aur aakhri 28 ke liye 4.

## Samasya samjho

- Sirf sabse haal ka pichhla din matter karta hai.
- Readings negative ya bahut badi ho sakti hain.
- Har din ka ek jawab hai.

> **Note:** Readings 10^9 tak hain, to reading se index wala array possible nahi. Map possible hai.

## Hal tak pahuncho

### Example 1: baari baari aane wali do readings

2 7 2 7 7 lo. Pehle map khaali hai. Din 3 ko 2 din 1 par milta hai: jawab 2. Din 4 ko 7 din 2 par: jawab 2. Din 5 ko 7 din 4 par: jawab 1.

**Kyun ye example?** Aakhri jawab dikhata hai ki map har baar update karna zaroori hai.

### Brute force

Har din se peeche chalo. Saari readings alag hon to 80000 dino par 3 billion se zyada comparisons.

### Optimal

`last[reading]` rakho. Din `i` ke liye ho to `i - last[temp[i]]`, warna -1. Phir `last[temp[i]] = i` set karo.

## Code likho

Input padho, `daysSince` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:days-since-same-temperature-re-run]]

Time complexity O(n) on average hai aur extra space O(n) hai.

Aam galti: padhne se pehle map update karna, jisse har gap 0 ho jaata hai.

**"Ise pichhli baar kahan dekha tha?" matlab value se position ka map.**
