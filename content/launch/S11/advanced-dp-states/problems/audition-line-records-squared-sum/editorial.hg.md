## Samasya

**Bulaye gaye actors ke har group me strict records ki ginti ka square lo, aur sab jodo.**

```text
Input   Output
3       10
3 1 2
```

Sirf group 1, 2 me do applause hain, to sum haath se check ho jaata hai.

## Samasya samjho

- Group me line ka kram wahi rehta hai.
- `r` un voices ko ginta hai jo pehle bulayi gayi sab voices se strictly tez hain.
- Khaali group samet `2^n` groups hain.

> **Note:** Hume squares ka sum chahiye, to sirf groups ki ginti kaafi nahi.

## Hal tak pahuncho

### Example 1: do actors aur unke groups

Voices 4 phir 9 lo. Groups hain khaali, 4, 9 aur dono. Unki `r` values 0, 1, 1 aur 2 hain. Ginti 4, `r` ka sum 4 aur squares ka sum 6. Ek tez actor jodne par (r + 1)² = r² + 2r + 1 lagta hai, to naye squares 6 + 8 + 4 = 18 jodte hain.

**Kyun ye example?** Isse dikhta hai ki teen numbers saath le chalne padte hain.

### Brute force

Saare `2^n` groups try karo. 50000 actors par ye bekaar hai.

### Optimal

Group ka aage ka haal sirf uski sabse tez voice par depend karta hai. Har sabse tez voice ke liye `c`, `s`, `q` rakho: groups, `r` ka sum, `r²` ka sum. Actor `x`, `x` se dheeme har group me judd sakta hai; wo state `x` par `(c, s + c, q + 2s + c)` ke saath jaate hain, aur purani jagah bhi rehte hain. `x` ya usse tez wale groups use bina applause ke le ya chhod sakte hain, to wo double hote hain. Voice ranks par segment tree prefix sum deta hai aur tez wale suffix ko lazy factor se double karta hai.

## Code likho

Input padho, `sumSquaredRecords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:audition-line-records-squared-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Barabar voice ko tez maanna, ya tez states ko double karna bhool jaana.

**Squares ka sum chahiye to ginti, sum aur square sum saath le chalo.**
