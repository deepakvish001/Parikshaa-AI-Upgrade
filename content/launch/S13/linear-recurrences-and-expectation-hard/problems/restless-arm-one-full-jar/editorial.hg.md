## Samasya

**Saari beads ek jar me aane tak random moves ki expected ginti nikaalo, jab jars me bead girne ki probability alag alag hai.**

```text
Input   Output
2 3     6
1 1
1 2
```

Har move 1/3 · 1/2 = 1/6 probability se kaam khatam karta hai, to expected 6 moves hain.

## Samasya samjho

- Koi bhi jar saari beads paane wala ho sakta hai.
- Move ke baad sab kuch waisa hi reh sakta hai; wo phir bhi gina jaata hai.
- Jawab ek fraction hai, jo prime ke modulo print hota hai.

> **Note:** Ek jar akela ek seedhi chain hai: `a` beads se wo (n - a)/n · q probability se upar aur a/n · (1 - q) se neeche jaata hai, jahan q us jar me girne ka chance hai.

## Hal tak pahuncho

### Example 1: chaudai 1 aur 2 ke do jars, har ek me ek bead

Jar 1 ko 3 aur phir 12 moves chahiye, yaani khaali se 15 aur abhi se 12. Jar 2 ko 3/2 aur 15/4, yaani khaali se 21/4 aur abhi se 15/4. 1/15 aur 4/21 ka sum 9/35 hai, to C = 35/9. Jawab 35/9 · (12/15 + 15/21 - 1) = 2 hai.

**Kyun ye example?** Jars ke times alag hain, to barabar shares galat jawab dete.

### Brute force

Beads baantne ke har tareeke ki ek state lo to equations bahut zyada hain; 10 jars me 10 beads ke hi 92378 tareeke hain.

### Optimal

D(a) ek jar ka a se a + 1 beads tak ka average time hai. Tab D(a) = (n + a·(1 - q)·D(a-1)) / ((n - a)·q). D ke sums H(a) dete hain, yaani a beads se saari n tak ka time. Jab tak arm chalti hai, har H average me har move 1 ghatta hai, aur sum 1 wale shares ka mix bhi. Shares C / H(0) lo. Ant me jeetne wale ka 0 hai aur baaki har jar ka C. To moves ki expected ginti shuru ki value minus (m - 1)·C hai.

## Code likho

Input padho, `expectedMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:restless-arm-one-full-jar-run]]

Time complexity O(m · n) hai aur extra space O(m + n) hai.

Aam galti: barabar shares lena. Tab ant ki value jeetne wale par nirbhar hai, jiski probability nahi pata.

**Potential aisa chuno ki har mumkin ant ki value ek hi ho.**
