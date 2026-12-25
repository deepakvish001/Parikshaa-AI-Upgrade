## Samasya

**Sab entries ka plates guna price kaise jodein ki total overflow na ho?**

```text
Input   Output
3       105
2 40
1 25
0 90
```

Entries ka kharcha 80, 25 aur 0 paise hai, isliye bill 105 hai.

## Samasya samjho

- Har entry `plates × price` jodti hai; cancel wali zero jodti hai.
- Koi entry hi na ho to jawab `0` hai.

> **Note:** ek entry int mein aa jaati hai, mahine ka total nahi aata.

## Hal tak pahuncho

### Example 1: chhota mahina

Entries `(3, 10)` aur `(2, 7)` lo. Running total 0 se shuru hota hai, pehli entry ke baad 0 + 30 = 30 aur doosri ke baad 30 + 14 = 44 banta hai. Wahi aakhri value result hai.

**Kyun ye example?** isse wo ek value dikhti hai jo entry se entry tak saath chalti hai.

### Brute force

Ek `long long` banao, entries par loop chalao aur har kharcha jodo. Ye sahi hai aur har entry par ek step leta hai.

### Optimal

`std::accumulate(first, last, start, rule)` wahi loop aapke liye chalata hai. Wo ek running value rakhta hai aur har entry par use `rule(running, entry)` se badal deta hai. Yahan rule ek lambda hai jo purana sum aur entry ka kharcha jodkar deta hai. Jaal type mein hai: running value ka type `start` wala hota hai, na elements wala, na aapke function ke return type wala. Sirf `0` ek `int` hai, to har naya sum wapas int mein thoos diya jaata hai. `0LL` likho, aur lambda ke pehle parameter ko bhi `long long` banao. Andar guna bhi `long long` mein karo taaki bade limits par bhi aadat kaam aaye.

## Code likho

Input padho, `billTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `0` se shuru karna kyunki result baad mein long long mein rakha jaata hai; nuksaan usse pehle ho chuka hota hai.

**Starting value hi poore sum ka type chunti hai.**
