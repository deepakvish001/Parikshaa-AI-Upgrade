## Samasya

**Do barabar halves wala sabse lamba block dhoondo jisme ek letter alag ho sakta hai.**

```text
Input      Output
8          3 1
mnomnpqr
```

`mnomnpqr` me block `mnomnp` ke halves `mno` aur `mnp` hain, ek farak ke saath, to half 3 hai.

## Samasya samjho

- Dono halves bilkul saath saath hote hain.
- Ek typo allowed hai, zero bhi theek hai.
- Half `L` chalta hai, to zaroori nahi ki usse chhota half bhi chale.

> **Note:** Beech me gap ho sakte hain, isliye `L` par binary search galat hai. Har `L` try karna hoga, lekin saste me.

## Hal tak pahuncho

### Example 1: anchor par hi typo

`abcdxbcd` aur `L = 4` lo. Anchor `x` position 1 hai, jo position 5 se milta hai. Aage kuch match nahi hota, lekin ek typo ke saath agle 4 letters match hote hain, to echo anchor se hi shuru hota hai.

**Kyun ye example?** Typo anchor par ho to zero mismatch wala extension khaali hota hai.

### Brute force

Har half aur har start try karo. Sliding window ke saath bhi ye lagbhag n squared hai, aur n 50000 hai.

### Optimal

`L` fix karo aur positions 0, L, 2L aage tak nishaan lagao. Half `L` wale echo ke pehle half me theek ek nishaan `x` hota hai, jo `x + L` se milta hai. Maan lo echo `x` se `d` letters pehle shuru hota hai. Pehle ke `d` letters aur baad ke `L - d` letters me milakar zyada se zyada ek farak ho. To peeche ka match aur aage ka match, dono zero aur ek mismatch ke saath, hashing aur binary search se nikaalo. `d` tab milta hai jab peeche zero aur aage ek, ya peeche ek aur aage zero, milakar `L` ban jaayein. Saare `L` milakar sirf lagbhag `n log n` anchors hote hain.

## Code likho

Input padho, `longestEcho` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-echo-with-one-typo-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: half par aise binary search karna jaise jawabon me gap na ho.

**Length L wale lambe dohraav dhoondne ke liye sirf har L-vi position dekho.**
