## Samasya

**Do alag forks par aane wali sabse badi branch shape batao, sides badalne ki chhoot ke saath.**

```text
Input             Output
7                 2
1 2 3 4 -1 -1 5
```

Fork 2 aur 3 ke neeche ek-ek end hai, alag sides me. Side badalne par barabar, to jawab 2.

## Samasya samjho

- Branch hamesha neeche tak jaati hai.
- Kai forks par ek saath swap ho sakta hai.
- Barabar size ki do alag branches ek doosre ke andar nahi ho sakti.

> **Note:** Barabar size ka matlab barabar shape nahi.

## Hal tak pahuncho

### Example 1: barabar size, alag shape

3 forks ki branch ek fork aur do ends ho sakti hai, ya teen ki line. Dono ka size 3 hai, par koi swap ek ko doosra nahi banata. Shapes ki dictionary inhe alag rakhti hai.

**Kyun ye example?** Sirf size dekhne par ye dono ek jaisi lagti.

### Brute force

Har do branches ko compare karo, sides dono tarah milakar. Sahi hai, par 10000 forks me lagbhag 50 million jodiyan hain.

### Optimal

Branch ki shape uske neeche ki do shapes se tay hoti hai, bina kram ke. Har nayi jodi (chhota number, bada number) ko agla khali number do, khali side ke liye 0. Tab do branches ek jaisi tabhi hain jab unhe same number mile. Neeche se upar chalo, size bhi rakho, aur jab jodi dictionary me pehle se mile to uska size candidate hai. Har fork par ek lookup.

## Code likho

Input padho, `largestTwinBranch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:largest-banyan-fork-shape-seen-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jodi ko left, right kram me rakhna, jisse swapped copies chhoot jaati hain.

**Shape ko uske hisson ke bina kram wale naamon se naam do.**
