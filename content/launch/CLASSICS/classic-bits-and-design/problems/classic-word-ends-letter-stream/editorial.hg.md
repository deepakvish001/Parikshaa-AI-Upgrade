## Samasya

**Har letter ke baad batao ki list ka koi code wahan khatam hota hai ya nahi.**

```text
Input   Output
2       00101
up
ac
xupac
```

`xupac` me code `up` teesre letter par aur `ac` paanchve par khatam hota hai, to marks `00101` hain.

## Samasya samjho

- Match abhi wale letter par khatam hona chahiye.
- Wo pehle kahin bhi shuru ho sakta hai, pichhle match ke andar se bhi.
- Codes 50 letters tak ke hain, to usse purane letters matter nahi karte.

> **Note:** Sirf haal ke letters matter karte hain, aur unhe naye se purane ki taraf padha jaata hai.

## Hal tak pahuncho

### Example 1: lambe code ke andar chhota code

Codes `tar` aur `a` lo, letters `star`. `s` aur `t` ke baad kuch khatam nahi. `a` ke baad code `a` khatam hota hai. `r` ke baad code `tar`. Marks `0011` hain.

**Kyun ye example?** Isse dikhta hai ki ek hit ke baad bhi chadhne wale codes dhoondhne padte hain.

### Brute force

Har letter ke baad saare codes ko text ke end se milao. 20000 codes aur 100000 letters par ye 2 billion tests hain.

### Optimal

Codes ko aakhri letter se milana hai, isliye unhe ulta karke trie me rakho. Letter aate hi root se us letter ke saath shuru karo aur mile hue text me peeche chalte jao. Jis node par code khatam ho wahan hit. Child na mile to miss. Codes kitne bhi hon, walk zyada se zyada 50 steps ka hai.

## Code likho

Input padho, `streamHits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-word-ends-letter-strea-run]]

Time complexity O(total length + L · 50) hai aur extra space O(total length) hai.

Aam galti: forward trie me ek hi position rakhna aur mismatch par restart karna, jisse fail hui koshish ke andar se shuru hua code chhoot jaata hai.

**Badhte text ke endings match karne ho to words ulte rakho aur text peeche se padho.**
