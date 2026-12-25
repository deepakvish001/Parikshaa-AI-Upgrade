## Samasya

**Actors ka wo group nikalo jisme fees ke har rupaye par sabse zyada chemistry ho, aur kai hon to sabse bada lo.**

```text
Input     Output
4 4       2 1
2 2 2 5   3
1 2 4     1 2 3
2 3 4
1 3 4
3 4 3
```

Actors 1, 2 aur 3 6 rupaye me 12 points dete hain. Actor 4 5 rupaye aur lekar sirf 3 points laata hai, to value gir jaati.

## Samasya samjho

- Jodi tabhi ginti hai jab dono actors group me hon.
- Value ek ratio hai, to bada group hamesha behtar nahi.
- Kai groups ki value best ho to unka union bhi best hota hai, isliye sabse bada group ek hi hai.

> **Note:** Fractions ko exact milana hai, to p aur q ko poore numbers rakho.

## Hal tak pahuncho

### Example 1: do barabar groups

4 actors lo, har ek ki fees 1, aur jode 1-2 aur 3-4 ke 5 points. Har jodi ki value 5/2 hai. Chaaron ki 10/4, wahi, to jawab chaaron hain.

**Kyun ye example?** Jo tareeka ek jodi par ruk jaata hai wo chhota group print karta hai.

### Brute force

Saare 2^n groups try karo aur fractions milao. 100 actors ke karib 10^30 groups hain.

### Optimal

Ek value `p/q` pakdo. Koi group use tabhi haraata hai jab `q·chemistry - p·fees` positive ho sake. Iska double chune hue actors par `q·(unki kul chemistry) - 2p·fee` ka sum hai, minus `q` guna kati hui jodiyon ki chemistry. To source ko positive score wale actors se jodo, negative score wale actors ko sink se, aur har jodi ko dono taraf `q·w` se. Minimum cut best group deta hai. Jab tak gain positive hai, `p/q` ko uski value banao aur dohrao; kuch hi rounds lagte hain. Gain zero ho to bache graph me jo actors sink tak nahi pahunch sakte wo sabse bada best group hain.

## Code likho

Input padho, `bestGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-value-group-of-actors-run]]

Time complexity a few maximum flows on n + 2 nodes hai aur extra space O(n + m) hai.

Aam galti: sabse kamzor actor ko baar baar hatana. Ye greedy best group chhod sakti hai.

**Ratio maximum karna ho to cut se baar baar poochho ki isse behtar ho sakta hai kya.**
