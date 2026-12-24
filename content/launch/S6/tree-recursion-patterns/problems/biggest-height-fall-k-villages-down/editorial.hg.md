## Samasya

**Kisi gaon aur usse kam se kam k paths neeche wale gaon ke beech sabse badi height girawat batao.**

```text
Input               Output
6                   30
50 90 40 70 30 20
2
```

k = 2 me yahan sirf top upper ban sakta hai. Do paths neeche sabse kam 20 hai, to jawab 30.

## Samasya samjho

- Upper gaon top se lower gaon ke raaste par hona chahiye.
- k se zyada doori bhi chalti hai.
- Chadhai se kuch nahi milta, to jawab 0 se kam nahi hota.

> **Note:** Alag branches ke do gaon jodi nahi bante.

## Hal tak pahuncho

### Example 1: kaafi upar ka ooncha gaon

`80 20 -1 60 -1 30` lo, k = 2. Raasta 80, 20, 60, 30 hai. 60 ke liye allowed upper 80 hai, girawat 20. 30 ke liye allowed uppers 80 aur 20 hain, girawat 50.

**Kyun ye example?** Sabse accha upper theek k paths upar wala nahi hota.

### Brute force

Har gaon se upar chalo aur kaafi door wale har gaon se compare karo. Sahi hai, par 10000 gaon ki line me lagbhag 50 million steps lagte hain.

### Optimal

Depth d wale lower gaon ke liye allowed uppers usi raaste ki depth 0 se d - k hain. Unme sirf sabse badi height chahiye. Ek stack rakho jisme entry i top se depth i tak ki sabse badi height hai. Gaon me aate waqt push karo, nikalte waqt pop, aur entry d - k padho. Har gaon par constant kaam hai.

## Code likho

Input padho, `biggestFall` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:biggest-height-fall-k-villages-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: poore raaste ki sabse badi height lena, jisme k se paas wale gaon bhi aa jaate hain.

**Prefix maximum ko neeche le jao aur k jagah peeche dekho.**
