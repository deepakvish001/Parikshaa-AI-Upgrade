## Samasya

**Wo sabse lambi chain dhoondo jisme har word pichhle me ek letter jodkar banta hai.**

```text
Input            Output
4                3
to ax ton town
```

to se ton banta hai, aur ton se town, to teen words jude hain.

## Samasya samjho

- Naya letter kahin bhi ja sakta hai, par purane letters apna kram rakhte hain.
- Chain ke words register me kahin se bhi aa sakte hain.
- Akela word length 1 ki chain hai.

> **Note:** Chain me length theek ek se badhti hai, to koi word do baar nahi aa sakta.

## Hal tak pahuncho

### Example 1: do possible parents

b, c, bc, ca aur bca lo. bc aur ca dono bca se pehle aa sakte hain. bc, b ya c se banta hai aur uski chain 2 hai. ca, c se banta hai aur uski bhi 2 hai. To bca ko 3 milta hai.

**Kyun ye example?** Ek word ke kai parents ho sakte hain, aur sirf sabse achha wala matter karta hai.

### Brute force

Har word se har bada word try karo aur saari chains follow karo. Chains bahut tez badhti hain, aur 20000 words ke saare pairs compare karna bhi 400 million checks hai.

### Optimal

Words ko chhote se bade kram me dekho. Length `L` wale word ke sirf `L` possible parents hain: har jagah se ek letter hatao. Har ek ko word se best chain length wale map me dhoondo. Phir `best[word]` mili hui sabse badi value me 1 jodkar hai. `L` zyada se zyada 16 hai, to ye kuch lakh lookups hain.

## Code likho

Input padho, `longestChain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-longest-one-letter-wor-run]]

Time complexity O(n log n + n · L²) hai aur extra space O(n · L) hai.

Aam galti: words ko diye kram me padhna, jisse child ke poochne tak parent solve hi nahi hua hota.

**Jab saare pairs compare karna slow ho, to thode se possible padosi banao aur unhe lookup karo.**
