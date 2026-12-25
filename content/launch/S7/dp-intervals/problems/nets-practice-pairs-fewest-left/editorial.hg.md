## Samasya

**Paas skill wali padosi jodiyon ko bhejne ke baad kam se kam kitne log bach sakte hain, batao.**

```text
Input     Output
4         0
1 2 3 1
```

1 2 3 1 me joda 1 2 allowed hai, par use lene par 3 aur 1 bachte hain jo jud nahi sakte. Pehle 2 3 lene par 1 1 bachta hai, aur phir koi nahi. To jawab 0 hai.

## Samasya samjho

- Sirf saath khade do log bulaaye ja sakte hain.
- Unke level barabar ya 1 alag ho sakte hain.
- Door wala insaan baad me padosi ban sakta hai.

> **Note:** Pehli mumkin jodi hamesha achhi jodi nahi hoti.

## Hal tak pahuncho

### Example 1: intezaar karne wala partner

3, 6, 6, 4 lo. Pehle dono 6 chale jaate hain. Phir 3 aur 4 saath aa jaate hain aur 1 alag hain, to wo bhi jaate hain. Jawab 0 hai, halaanki 3 aur 4 shuru me padosi nahi the.

**Kyun ye example?** Isse dikhta hai ki jodiyan ek doosre ke andar basti hain.

### Brute force

Har allowed jodi ko agla bulaawa maan kar baar baar aazmaao. 300 logon ke liye kram bahut zyada hain.

### Optimal

Koi hissa tabhi khali ho sakta hai jab uske pehle insaan ka paas level wala koi partner `k` ho. Unke beech ke sab apne aap khali hone chahiye, aur `k` ke baad wale bhi. Isse `clear[i][j]` chhote hisson se banta hai. Phir `left[end]` prefix ka best hai: aakhri insaan rukta hai, to ek zyada, ya wo `s` se shuru hone wale khali hisse ka ant hai, to `left[s]`.

## Code likho

Input padho, `fewestLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nets-practice-pairs-fewest-lef-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: aisa stack use karna jo jodi dikhte hi hata de, jisse behtar jod toot sakta hai.

**Jab hataane se gap band hota hai, jodiyan andar andar basti hain, to hisson me socho.**
