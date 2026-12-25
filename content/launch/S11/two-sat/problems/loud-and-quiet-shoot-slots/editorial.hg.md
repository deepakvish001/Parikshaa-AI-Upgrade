## Samasya

**Har crew ko slot A ya B do taaki koi loud shoot kisi doosre shoot ke saath ek bhi minute share na kare.**

```text
Input         Output
3             YES
1 5 6 8 0     AAB
2 3 9 9 0
4 7 20 30 1
```

Loud crew ka slot A 4 se 7 tak hai aur crew 1 ke dono slots se takraata hai, to wo B leta hai. Crew 1 aur 2 quiet hain aur overlap kar sakte hain.

## Samasya samjho

- Sire shaamil hain: minute 5 par khatam hone wala slot 5 se shuru hone wale se takraata hai.
- Quiet aur quiet kabhi nahi takraate; loud wala har joda takraata hai.
- Ek crew ke do slots ek hi boolean ki do ulti values hain.

> **Note:** Slots p aur q ka takraav "dono nahi" rule hai, jiske do arrows hain: p se not q aur q se not p.

## Hal tak pahuncho

### Example 1: line me teen slots

Sorted slots: ek quiet `[1,9]`, ek loud `[2,3]`, ek quiet `[4,5]`. Pehla sirf aage ke loud slots dekhta hai aur `[2,3]` rokta hai. Loud wala aage ke saare slots dekhta hai, par `[4,5]` uske khatam hone ke baad shuru hota hai. Loud se pehle wale ki taraf arrow pehle wale ke arrow ka ulta hai.

**Kyun ye example?** Isse dikhta hai ki aage dekhna kaafi hai, chahe pehle wala slot bahut lamba ho.

### Brute force

Saare 2^n plans try karo. Har takraane wale jode ke liye edge behtar hai, par karodon edges ban sakte hain.

### Optimal

2n slots ko start se sort karo. Slot p ke liye takraane wala har baad ka slot p ke khatam hone tak shuru ho jaata hai, to wo ek block banate hain. Sorted kram par segment tree banao jiske nodes naye boolean hain, matlab "neeche kuch chuna gaya": arrows child se parent. Doosre tree me sirf loud slots. Loud slot apne block ke nodes pehle tree me rokta hai, quiet slot doosre me. Har arrow ka ulta bhi jodo. Phir SCC O(n log n) edges par 2-SAT solve karta hai.

## Code likho

Input padho, `bookSlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loud-and-quiet-shoot-slots-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: tree ke arrows sirf ek taraf jodna, ya quiet slots se kuch na rukwana ki loud wale "sambhaal lenge".

**Aage point karo, aur peeche ka kaam contrapositive par chhodo.**
