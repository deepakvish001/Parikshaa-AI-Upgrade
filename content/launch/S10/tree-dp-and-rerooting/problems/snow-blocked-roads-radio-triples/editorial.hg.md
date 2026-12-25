## Samasya

**Band sadkon ke saare patterns par har group ke size ka cube jodo.**

```text
Input       Output
5           608
1 1 1 1 1
1 1 1 1
```

Chaaron sadkein khuli hon to 5 ka ek group aur 125 calls. Zyada sadkein band hon to bada group chhota hota hai aur akele gaon aate hain. Saare 16 patterns milkar 608 dete hain.

## Samasya samjho

- Group, band sadkein hatane ke baad bacha connected tukda hai.
- Har sadak apne aap band ya khuli hai, to `2^(n-1)` patterns hain.
- Jawab ek sum hai, modulo `1000000007`.

> **Note:** Bina logon wala group 0 jodta hai, par uske gaon doosron ko jodte hain.

## Hal tak pahuncho

### Example 1: teen gaon ki line, har ek me ek aadmi

Line 1-2-3 ke 4 patterns hain. Dono khuli to 27. Ek band to 8 + 1 = 9, aur aisa do baar. Dono band to 3. Total 48.

**Kyun ye example?** Isse dikhta hai ki wahi group kai patterns me aata hai, to patterns nahi, groups ko saath me gino.

### Brute force

Har pattern chalao aur groups naapo. 60000 gaon me 2^59999 patterns hain, namumkin.

### Optimal

Child `v` ko `u` me merge karte waqt sirf `u` wala group aage badh sakta hai. Uske liye patterns par 1, S, S² aur S³ ka sum rakho. Sadak khuli: size S + T ho jaata hai, to S² aur S³ binomial rule se khulte hain, aur S ki har power T ki power se judti hai. Sadak band: `u` ka size S rehta hai, har child pattern ke liye ek baar, aur child ka group poora, to uska cube sum finished total me jodo. Dono finished totals doosri side ke pattern count se guna hote hain, aur sadak ki do halaton ke liye do baar.

## Code likho

Input padho, `totalRadioCalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snow-blocked-roads-radio-tripl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek side ke finished total ko doosri side ke patterns se guna karna bhool jaana.

**Component size ki powers ka sum chahiye to saari chhoti powers saath le chalo aur binomial se merge karo.**
