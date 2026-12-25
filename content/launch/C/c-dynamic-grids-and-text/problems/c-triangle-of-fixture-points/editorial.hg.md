## Samasya

**Har team pair ka ek number bina do baar rakhe kaise sambhalein?**

```text
Input     Output
3 5       3
1 0 2 3   9
1 2 1 4   3 9 7
1 1 1 5
2 2 0
3 1
```

Pair 0 aur 2 row 2 ki jagah 0 par hai aur usme 3 hai. Team 1 pehle apni row padhti hai, 5, phir row 2 ki jagah 1, 4, total 9.

## Samasya samjho

- Row `i` mein partners `0` se `i` hain, to wo upar wali row se lambi hai.
- `slot` ko `a, b` aur `b, a` ke liye ek hi address dena hai.

> **Note:** row mitane se baad wali rows ke fixtures nahi chhute.

## Hal tak pahuncho

### Example 1: beech wali team ka total

4 teams aur team 2 lo. Uski apni row mein partners 0, 1 aur 2 hain, maano `1 5 2`. Team 3 wala fixture wahan nahi hai; wo row 3 ki jagah 2 par hai, maano 4. Total 1 + 5 + 2 + 4 = 12, har fixture ek baar padha.

**Kyun ye example?** is team ke partners row ke andar bhi hain aur neeche bhi.

### Brute force

Har total ke liye poora triangle chalo. 1000 teams mein kareeb paanch lakh numbers hain, 20000 totals ke liye bahut zyada.

### Optimal

`n` pointers allocate karo aur row `i` ko `i + 1` ka zero block do. `slot` mein badi team row chunti hai aur chhoti jagah. Total row `a` ki jagah `0` se `a` padhta hai, phir har agli row ki jagah `a`, kul `n` reads. Pehle har row free karo, phir pointer array.

## Code likho

Input padho, `slot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n^2) hai.

Aam galti: column walk ko row `a` se shuru karna, jisse practice points do baar ginte hain.

**Bina order wale pairs mein bada index row banta hai.**
