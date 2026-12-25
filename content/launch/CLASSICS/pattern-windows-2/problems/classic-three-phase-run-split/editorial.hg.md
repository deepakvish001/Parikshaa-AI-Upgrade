## Samasya

**Overs ko teen blocks me kaatne ke tareeke gino jinke run totals kabhi na giren.**

```text
Input         Output
6             3
1 5 3 5 4 5
```

Runs 1 5 3 5 4 5 ke liye teen acche cuts ke totals 1, 5, 17, phir 1, 8, 14, phir 6, 8, 9 hain.

## Samasya samjho

- Teeno blocks me kam se kam ek over hai.
- Barabar totals allowed hain.
- Jawab karib 5 billion tak ja sakta hai, to 64-bit number use karo.

> **Note:** Runs kabhi negative nahi, to prefix totals kabhi nahi girte. Isi se acchi jagahein ek lagataar range banti hain.

## Hal tak pahuncho

### Example 1: shaant shuruaat

0 0 2 2 lo. Overs 1 aur 2 ke baad cut karne par 0, 0, 4 milta hai. 1 aur 3 ke baad 0, 2, 2. 2 aur 3 ke baad 0, 2, 2. Teeno acche hain, to jawab 3 hai.

**Kyun ye example?** Zeros se bahut ties bante hain aur dikhta hai ki khaali block kabhi nahi ginna.

### Brute force

Cut ki har jodi try karo. 100000 overs me ye karib 5 billion jodiyan hain.

### Optimal

Maano `p[k]` pehle k overs ke runs hain. Opening pehle i overs tay karo. j overs ke baad khatam hone wale middle ko `p[j] >= 2 * p[i]` chahiye, aur finish usse chhota na ho iske liye `2 * p[j] <= p[n] + p[i]` chahiye. Pehli shart kisi j se aage sach hai aur doosri kisi j tak, to acche j ek range banate hain. i badhne par `p[i]` girta nahi, to dono sire sirf daayein jaate hain. `lo` aur `hi` pointers rakho, `lo` kam se kam `i + 1` aur `hi` zyada se zyada `n`, aur `hi - lo` jodo.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-three-phase-run-split-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki lo, i ke baad hona chahiye. Shuru me zeros hon to khaali middle gin liya jaata hai.

**Ek cut tay karo aur doosre ki range gino.**
