## Samasya

**Blocks ke alag shapes gino, jahan letters ka naam badalne se shape nahi badalta.**

```text
Input   Output
abab    4
```

`abab` me ek length ke har block ka shape same hai, to 4 shapes hain.

## Samasya samjho

- Codebook one-to-one renaming hai, to sirf barabar letters ka pattern matter karta hai.
- Alag length ke blocks kabhi ek jaise nahi hote.
- Har jode ke liye codebook alag ho sakta hai.

> **Note:** Letters sirf 10 hain, aur solution isi number par tika hai.

## Hal tak pahuncho

### Example 1: ek chhota tape

`aab` lo. Length 1 ka ek shape hai. Length 2 ke do shapes hain, `aa` barabar letters wala aur `ab` alag letters wala. Length 3 ka ek, `aab`. Jawab 4 hai.

**Kyun ye example?** Yahan same length ke do blocks do shapes me bant jaate hain, `abab` se ulta.

### Brute force

Har block ke letters ko pehli baar aane ke kram se rename karo aur set rakho. Karib 2·10^8 blocks hain.

### Optimal

Block ki har jagah ko block ke andar usi letter tak peeche ki doori se likho, ya 0 agar wo nahi hai. Do blocks theek tab ek jaise dikhte hain jab unke codes barabar hon. Block ka code uske suffix ke code ki shuruaat hai, to hum saare suffix codes ki alag shuruaaten ginte hain. Suffixes ko codes se sort karo aur `n(n+1)/2` se padosiyon ki common length ghatao. Tez compare ke liye dekho ki suffix `i` ka code poore tape ke doori array jaisa hai, bas `i` ke baad har letter ki pehli jagah par 0 hai. Aisi jagahein zyada se zyada 10 hain. Dono suffixes ki special jagahon ke beech codes raw dooriyan hain, to doori array par LCP query unhe koodkar paar karti hai. Special jagah par dono values seedha compare karo. Ek comparison me karib 20 jumps se zyada nahi.

## Code likho

Input padho, `countShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegrams-same-after-letter-re-run]]

Time complexity O(n · 10 · log n) hai aur extra space O(n log n) hai.

Aam galti: doori array ka suffix array banakar uska kram use karna. Zeros kram badal dete hain.

**Jab suffix kisi tay array se thodi jagahon par hi alag ho, to un jagahon ke beech koodo.**
