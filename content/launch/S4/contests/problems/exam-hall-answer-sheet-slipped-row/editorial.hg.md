## Samasya

**Zyada se zyada ek row kaat kar sabse bada total batao.**

```text
Input    Output
6        15
ABCDAB
AB.CDA
```

Bina badlaav ke marks 3 bante hain. Row 3 blank hai. Use hatane par rows 4 se 6 upar aati hain aur questions 3 se 5 ka sahi jawab deti hain, to total 15 hai.

## Samasya samjho

- Kaati hui row se upar ki rows jaisi likhi hain waisi score hoti hain.
- Kaati hui row se aage question `i`, row `i+1` padhta hai, aur question `n` ko 0 milta hai.
- Kuch na kaatna bhi allowed hai.

> **Note:** Galat letter ek mark kaatta hai, isliye sabse zyada sahi jawab wali row hamesha sabse bada total nahi deti.

## Hal tak pahuncho

### Example 1: bilkul upar hua slip

Key `BAC`, sheet `DBA`. Jaisa likha hai teeno galat: -3. Row 1 kaato: sheet `BA` aur blank, 6. Row 2 kaato: `DA` aur blank, 2. Row 3 kaato: `DB` aur blank, -2. Best 6 hai.

**Kyun ye example?** Isse dikhta hai ki row ki har choice questions ko ek waise hi upar wale hisse aur ek khiske hue neeche wale hisse me baant-ti hai.

### Brute force

Har row ke liye nayi sheet banao aur poori score karo. Ye n rows ki n sheets hain, n = 10^5 par karib 10^10 steps.

### Optimal

`above` kaati row se pehle ke questions ka score rakho, aur `below` baad ke questions ka, jo ek row neeche se padhe jaate hain. Shuru me `above` poora bina badla score hai. Kaati row ko neeche se upar le jao: question `p` ko `above` se hatao, aur row `p+1` se padha question `p` `below` me jodo. Jawab sabse bada `above + below`, ya bina badla score hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-answer-sheet-slipped-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: ek deletion zabardasti karna, ya sirf pehli galat row dekhna.

**Ek deletion matlab ek prefix aur ek khiska hua suffix, aur chalte-chalte dono rakhe ja sakte hain.**
