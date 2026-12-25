## Samasya

**Har start aur starting fuel ke liye probe ka aakhri fuel batao.**

```text
Input     Output
4 3 3     7
2 3 4 5   3
1 2 4     15
2 3 8
3 4 30
1 2
1 1
4 10
```

Pehla mission 2 units se shuru hota hai aur planet 1 se 2 leta hai. Need 4 wali lane khulti hai, planet 2 se 3 milte hain, aur 7, need 8 se kam hai.

## Samasya samjho

- Lane phir kabhi band nahi hoti, kyunki fuel kabhi ghatta nahi.
- Visit ka order aakhri fuel nahi badalta.
- Missions ek doosre par asar nahi daalte.

> **Note:** Jawab ek planet group ka total fuel plus p hota hai.

## Hal tak pahuncho

### Example 1: khud ko kholne wali chain

Line me fuel 1, 2, 4 aur need 1 aur 3 ki lanes lo. Planet 1 se 0 ke saath: fuel 1 pehli lane kholta hai, fuel 3 doosri, aur aakhir me 7.

**Kyun ye example?** Isse dikhta hai ki raaste me liya fuel agli lane kholta hai.

### Brute force

Har mission ke liye lane needs ki priority queue se visited set badhao. 20000 missions aur 20000 lanes par karodon steps.

### Optimal

Need ke badhte order me lanes jodo aur har merge ko fuel sum wala naya node do. Node x se parent par tab jaa sakte ho jab p plus x ka sum us merge ki need ke barabar ya zyada ho. Yaani upar tak need − sum ≤ p chahiye. Har node ke 2^k ancestors aur raaste ka sabse bada need − sum rakho, aur bade k se chhote ki taraf kudo.

## Code likho

Input padho, `finalFuel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:space-probe-growing-fuel-run]]

Time complexity O((n + m + q) log n) hai aur extra space O(n log n) hai.

Aam galti: need ko sirf starting fuel se compare karna.

**Merge tree "kitni door ja sakta hoon" ko ek chadhai bana deta hai.**
