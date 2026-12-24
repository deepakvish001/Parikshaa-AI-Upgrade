## Samasya

**lo se hi tak ke sizes ki wo ordered lists gino jinka jod n hai.**

```text
Input   Output
7 2 4   5
```

Sizes 2, 3 aur 4 se saat phool 5 order me bante hain, jaise 3+4 aur 4+3.

## Samasya samjho

- Ladiyon ka order maayne rakhta hai.
- Range ka har size bina limit ke milta hai.
- Sizes se n na ban sake to jawab 0 hai.

> **Note:** Range bahut badi ho sakti hai, isliye har lambai par har size try karna slow hai.

## Hal tak pahuncho

### Example 1: sizes 1 se 3, paanch phool

0 se 4 ki ginti 1, 1, 2, 4 aur 7 hai. 5 ke liye block 2, 4 aur 7 hai, jo 13 deta hai. Aage badhne ke liye agli value jodo aur sabse purani hatao.

**Kyun ye example?** Is walk se dikhta hai ki do padosi blocks me sirf do numbers ka fark hai.

### Brute force

Agli ladi ke liye har size try karo aur recurse karo. Lists ki ginti lagbhag har phool par dugni hoti hai, to ye khatam nahi ho sakta.

### Optimal

Aakhri ladi ka size s hai, to `ways[i]` sabhi allowed s ke `ways[i - s]` ka jod hai. Ye padosi cells hain. Unka jod ek variable me rakho. Jab i ek badhta hai, `ways[i - lo]` andar aata hai aur `ways[i - hi - 1]` bahar jaata hai. Har lambai ka kaam constant hai.

## Code likho

Input padho, `garlandWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garland-string-length-ways-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: modulus ke andar ghatana aur modulus wapas na jodna.

**Jab table ka cell ek block ka jod ho, to block ka jod chalta rakho.**
