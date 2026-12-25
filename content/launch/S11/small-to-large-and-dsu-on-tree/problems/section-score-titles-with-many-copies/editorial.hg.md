## Samasya

**Har subtree ke liye sabse bada s batao jisme kam se kam s titles ki kam se kam s copies hon.**

```text
Input     Output
4         2 2 1 1
1 1 2
7 5 7 9
1 2 1 3
```

Sample 1 me section 2 ke totals 2 aur 3 hain, to score 2 hai. Root ke totals 2, 2 aur 3 hain: sirf ek total 3 tak pahunchta hai, to score 2 hi rehta hai.

## Samasya samjho

- Alag shelves se ek title ki copies ginne se pehle jodi jaati hain.
- Score titles ginta hai, to akela ek title kabhi 1 se zyada nahi deta.
- Totals 3.5·10^13 tak jaa sakte hain, to 64-bit integers lo.

> **Note:** Upar jaate hue stock sirf badhta hai, to kisi section ka score uske kisi child se chhota nahi hota.

## Hal tak pahuncho

### Example 1: ek update jo score badhata hai

Maano totals 4, 3, 2 hain aur score 2: 2 se upar do titles hain, 4 aur 3 wale. 2 wale title me 1 copy jodo. Ab 2 se upar teen titles hain, to score 3 ho jaata hai. Theek 3 wale titles upar wale group se nikalte hain, aur usme sirf 4 wala bachta hai.

**Kyun ye example?** Isse teen cheezein dikhti hain jo rakhni hain: score, usse upar kitne titles, aur har value par theek kitne.

### Brute force

Har subtree ke titles jodo aur totals sort karo. Lambi chain me ye sort karne ke liye karib 600 million entries hain.

### Optimal

Har section ke liye totals ka map, uska score `s`, `s` se zyada copies wale titles ki ginti, aur `s` se upar har total wale titles ki ginti rakho. Bade child map ko dobara use karo aur chhote ko ek ek title daalo. Ek update ek title ko purane total se naye par le jaata hai. Jab tak `s` se upar `s` se zyada titles hon, `s` badhao aur naye `s` wale titles ko us group se hata do. Score sirf upar jaata hai, aur `m` titles jodne se wo zyada se zyada `m` badhta hai, isliye kul kaam O(n log n) map operations hai.

## Code likho

Input padho, `sectionScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:section-score-titles-with-many-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har merge ke baad poore map se score dobara nikalna. Merge tez rehta hai par jawab nahi.

**Jab jawab sirf badh sakta ho, to use rakho aur aage badhao, dobara se mat nikalo.**
