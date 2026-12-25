## Samasya

**Har layer ke baad un saari strings ki total length batao jo khud nahi aatin, par unka har chhota hissa aata hai.**

```text
Input   Output
5 2     3
abaab   6
        7
        11
        12
```

`abaab` ki aakhri layer ke baad theek `bb`, `aaa`, `bab` aur `aaba` just missing hain, milkar 12 letters.

## Samasya samjho

- Bas do strings check karna kaafi hai: pehle letter ke bina aur aakhri letter ke bina.
- Jo letter kabhi use nahi hua, wo 1 bead ginta hai.
- Ek nayi layer kuch just-missing strings hata sakti hai aur kuch nayi bana sakti hai.

> **Note:** Jawab 2^31 se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do barabar letters ke baad naya letter

2 types aur crystal `aab` lo. `aa` ke baad missing strings `b` aur `aaa` hain, 4 beads. `b` aane ke baad `b` missing nahi rehta, par `ba` aur `bb` missing hain. `aaa` ke saath 7 beads hote hain.

**Kyun ye example?** Ek string list se nikli, phir bhi number badh gaya.

### Brute force

Har layer ke baad saare patterns ki list banao aur unhe badhao. 70000 layers par sirf end me hi 2.4 billion patterns ho sakte hain.

### Optimal

Maano `a + X + b` just missing hai. `X + b` kahin `a` ke bina aata hai, to `X` aur `a + X` alag states me hain. Isliye `a + X` kisi state `v` ki sabse chhoti string hai, aur `X` `link(v)` ki sabse lambi. State `v` `len(link) + 2` length ki `reads(link) - reads(v)` strings deta hai. In products ka sum rakho, plus unused letters. `p` se naya arrow `p` ke term ko aur uske kids ke terms ko badalta hai, sab ek hi rule se. Copied state purane state ka term le leta hai, aur purane ka apna term 0 ho jaata hai. End me naya state apna term jodta hai. Automaton aise sirf `O(n)` changes karta hai.

## Code likho

Input padho, `missingBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:just-missing-crystal-patterns-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: copied state ko bina kids ke shuru karna. Purana state use turant link karta hai.

**Agar jawab links par sum hai, to use automaton ke saath hi badhao.**
