## Samasya

**Kai strings ke distinct substrings gino, jahan string aur uska reverse ek hi hain.**

```text
Input   Output
2       5
aab
ba
```

Rassiyon aab aur ba me padhe ja sakne wale runs a, b, aa, ab, ba, aab aur baa hain. Har ek ko uske reverse ke saath jodo to a, b, aa, ab aur aab bachte hain.

## Samasya samjho

- Run ek hi rassi ke andar hona chahiye.
- Barabar runs ek baar ginte hain, chahe kahin bhi hon.
- Palindrome apna hi reverse hota hai.

> **Note:** Saari padhi ja sakne wali strings ka set reversal me band hai.

## Hal tak pahuncho

### Example 1: strings ko unke reverse ke saath jodna

Rassi abb lo. Kisi bhi taraf se: a, b, ab, ba, bb, abb, bba, yaani 7. Palindromes a, b, bb, yaani 3. To (7 + 3) / 2 = 5 sightings hain: a, b, ab, bb, abb.

**Kyun ye example?** Isse dikhta hai ki jode do baar ginte hain aur palindromes ek baar, to palindromes jodne se aadha karna sahi ho jaata hai.

### Brute force

Har run ko uski chhoti direction me set me daalo. 50000 flags ki rassi me ek billion se zyada runs hain.

### Optimal

D saari rassiyon aur saari ulti rassiyon ke distinct substrings ki ginti ho. Ye set reversal me band hai. Jo sighting palindrome nahi wo isme do baar hai aur har palindrome ek baar, to D + P har sighting ko do baar ginta hai. Har rassi aur uske reverse par ek hi suffix automaton banao, har baar root se shuru karke aur pehle se bane states dobara use karke; D, `len(v) - len(link v)` ka sum hai. Saari rassiyon par palindromic tree P deta hai, do roots chhodkar uske nodes ki ginti.

## Code likho

Input padho, `sightings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flag-runs-seen-from-either-sid-run]]

Time complexity O(total length) hai aur extra space O(total length · 26) hai.

Aam galti: palindromes ke bina D ko 2 se divide karna, ya har rassi ka alag automaton banana.

**Symmetry tak ginne ke liye fixed points jodo aur aadha karo.**
