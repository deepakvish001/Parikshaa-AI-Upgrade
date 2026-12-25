## Samasya

**Wo spots gino jahan kam se kam n - 1 birds sunai dete hain.**

```text
Input    Output
4        3
10 2 1
12 2 1
11 2 1
11 2 3
```

Ek spot par chaaro birds sunai dete hain, aur do aur spots par theek teen.

## Samasya samjho

- Bird apne spot ke aas paas ek diamond ke andar sunai deta hai.
- Achhe spot se zyada se zyada ek bird missing hota hai.
- Jawab itna bada ho sakta hai ki spot spot ghoomna namumkin hai.

> **Note:** Jin spots se sirf bird `i` missing hai, wo alag alag birds ke liye kabhi overlap nahi karte, to seedha jod sakte ho.

## Hal tak pahuncho

### Example 1: naye numbers me ek diamond

(0, 0) par loudness 1 wala bird 5 spots cover karta hai. u = p + q aur v = p - q me ye -1 ≤ u ≤ 1 aur -1 ≤ v ≤ 1 me hain. Us square me 9 pairs hain, par spot sirf wo 5 hain jahan u aur v dono odd ya dono even hain.

**Kyun ye example?** Isse parity ka niyam dikhta hai, jo aasani se bhool jaate hain.

### Brute force

Birds ke paas ka har spot dekho aur saare birds test karo. Area 10^16 spots tak ho sakta hai.

### Optimal

u = p + q aur v = p - q se ghumao. Har diamond square ban jaata hai, aur squares ka common hissa chaar bounds wala rectangle hai. Har side par even aur odd numbers gino aur even guna even plus odd guna odd lo. Saare birds ke liye ye A hai aur bird i ke bina B(i). Jawab A plus saare B(i) - A ka jod hai. Har bound ki do sabse badi values rakho: agar bird i ke paas best hai to doosri lo.

## Code likho

Input padho, `countSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bittern-calls-all-but-one-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: negative numbers ke aadhe ko zero ki taraf round karna.

**Diamonds ko square banao, phir parity ka dhyan rakho.**
