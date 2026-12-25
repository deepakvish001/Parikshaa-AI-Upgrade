## Samasya

**Ek grade par har what-if ke liye batao ki zyada se zyada kitni eentein bik sakti hain.**

```text
Input   Output
2 2 3   9
5 4     4
1 3     13
3 10
0 5
0 0
1 100
```

Pehle sawaal me kuch nahi badalta, to saari 9 eentein bikti hain. Grade 0 hat jaaye to sirf doosra kharidaar le sakta hai, aur sirf 4 eentein.

## Samasya samjho

- Kharidaar sirf apne mask ke grades se eentein leta hai.
- Use thoda bhi diya ja sakta hai, isliye ye eenton ka flow hai.
- Har sawaal diye hue stock se hi shuru hota hai.

> **Note:** Grades se kharidaaron ka flow apne sabse chhote cut se ruka hota hai.

## Hal tak pahuncho

### Example 1: ek nakhre wala aur ek flexible kharidaar

Stock 3 aur 3 lo. Kharidaar A grade 0 leta hai aur 5 chahta hai, B dono leta hai aur 2 chahta hai. C khali ho to kul zaroorat 7. C sirf grade 0 ho to 3 plus B, jo grade 1 bhi leta hai, yaani 3 + 2 = 5. Dono grades ho to 6. Sabse chhota 5 hai.

**Kyun ye example?** Yahan tight set akela grade 0 hai, na saara stock aur na saari zaroorat.

### Brute force

Har sawaal par maximum flow chalao. 20000 kharidaaron ke saath 20000 flows bahut slow hain.

### Optimal

Set C ke grades cut karo. Tab jo kharidaar C ke bahar ka grade leta hai use bhi cut karna padega. To jawab C par stock(C) + kul zaroorat − C ke andar ki zaroorat ka minimum hai. Sum over subsets har C ke andar ki zaroorat de deta hai. Grade g badalne ka asar sirf g wale sets par hai: g ke bina wala minimum rakho, aur g ke saath wala minimum uska stock hatakar. Jawab min(pehla, doosra + v) hai.

## Code likho

Input padho, `whatIf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brick-grades-buyers-what-if-run]]

Time complexity O(n + k · 2^k + q) hai aur extra space O(2^k) hai.

Aam galti: badlaav ke baad bhi purane tight set ko hi maanna. Koi doosra set sabse chhota ban sakta hai.

**Types kam aur kharidaar zyada hon to types ke subsets par cuts socho.**
