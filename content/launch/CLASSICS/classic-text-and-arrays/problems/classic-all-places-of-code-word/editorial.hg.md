## Samasya

**Har wo position batao jahan se word tape ke andar shuru hota hai.**

```text
Input       Output
abcabxabc   2
abc         1 7
```

Word abc position 1 par aur position 7 par fit hota hai, jabki position 4 ki koshish x par toot jaati hai.

## Samasya samjho

- Positions 1 se ginte hain.
- Overlap karne wali saari copies ginti hain.
- Koi copy na ho to sirf 0 print karo.

> **Note:** Agar tape par kabhi peeche na jaao to tape ek hi baar padhni padti hai.

## Hal tak pahuncho

### Example 1: aisa fall back jo match ka hissa bachata hai

aaab me aab dhoondho. aa ke baad agla letter a hai, b nahi. aa ka sabse lamba shuruaati hissa jo uska ant bhi hai wo a hai, to 1 mila hua letter rakho aur naya a jodo, yani 2. Phir b word poora karta hai, jo position 2 se shuru hota hai.

**Kyun ye example?** Zero se dobara shuru karne par wo copy kho jaati jo nakaam copy ke beech se shuru hoti hai.

### Brute force

Har position par word milaao. Dono lengths badi hon to ye billions letter checks hain.

### Optimal

Pehle word ke har shuruaati hisse ke liye sabse lamba chhota shuruaati hissa nikaalo jo uska ant bhi ho; yahi prefix function `pi` hai. Phir tape par `j`, yani mile hue letters ki ginti, ke saath chalo. Jab tak agla letter fit na ho, `j = pi[j-1]` karo. Fit ho to 1 jodo. Jab `j` word ki length tak pahunche, start note karo aur phir `j = pi[j-1]` karo taaki overlaps bache rahein. `j` har letter par zyada se zyada ek baar badhta hai, isliye kul giraavat n se zyada nahi. Interviewer aage rolling hash, ya ek saath kai words ke baare me pooch sakta hai.

## Code likho

Input padho, `patternStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-all-places-of-code-wor-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: match ya mismatch ke baad `j = 0` karna. Isse overlap aur aadhe mile copies kho jaate hain.

**Text par kabhi peeche mat jao; bas match chhota karo.**
