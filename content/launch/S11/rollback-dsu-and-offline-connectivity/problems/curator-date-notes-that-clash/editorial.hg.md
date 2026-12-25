## Samasya

**Board ke notes se do exhibits ke saal ka fark batao, ya unknown ya clash bolo.**

```text
Input      Output
4 8        15
+ 1 2 10   clash
+ 2 3 5    unknown
? 1 3      -15
+ 1 3 20
? 3 1
? 4 1
- 3
? 3 1
```

Pehla sawaal notes 1 aur 2 se: 10 + 5 = 15. Note 3 unhi do ke beech 20 maangta hai, to bundle tab tak clash karta hai jab tak wo utar na jaaye.

## Samasya samjho

- Note dono taraf chalta hai: aage `d` judta hai, peeche ghat-ta hai.
- `unknown`, `clash` se pehle aata hai: alag bundles wale exhibits unknown hain.
- Clash sirf ek bundle ka hota hai.

> **Note:** Saari lines pehle se pata hain, to har note ki lagne wali lines ki range pata hai.

## Hal tak pahuncho

### Example 1: teen exhibits ki chain aur ek galat note

1 se 2 par 3 aur 2 se 3 par 4 lagao. 3 ke saal me se 1 ka saal ghatao to 7. 3 se 1 par 0 lagao: ise fark 0 chahiye, to bundle clash karta hai. Wo note utaaro to jawab phir 7 hai.

**Kyun ye example?** Isse dikhta hai ki clash theek tabhi jaana chahiye jab usse banane wala note jaaye.

### Brute force

Har sawaal par poore bundle me chalo aur uske notes check karo. Ek bundle me 17000 notes aur 17000 sawaal hon to ye kai sau million steps hain.

### Optimal

Line numbers par segment tree banao aur har note ko uski range cover karne wale nodes par rakho. Tree par chalo. Node me aate hi uske notes ek union find me jodo jo har child ke liye uske saal me se parent ka saal rakhta hai. Chhote group ko bade ke neeche lagao aur compress kabhi mat karo. Agar dono siron ka root pehle se ek hai, to rakhe hue fark ko `d` se milao; alag ho to root ke clash count me 1 jodo. Merge par child ka count parent me judta hai. Node se nikalte waqt links aur counts undo karo. Sawaal wala leaf do roots padhta hai.

## Code likho

Input padho, `dateNotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:curator-date-notes-that-clash-run]]

Time complexity O((q log q) log n) hai aur extra space O(n + q log q) hai.

Aam galti: poore board ka ek hi clash flag rakhna, ya use undo karna bhool jaana. Saal 32 bit me bhi mat rakho: jod 10 ki power 13 se aage jaata hai.

**Jo cheez union find me link nahi ban sakti, use aisi ginti banao jo undo ho sake.**
