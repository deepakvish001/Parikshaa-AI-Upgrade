## Samasya

**Lagataar meters ke wo groups gino jinka gcd guna length kam se kam T ho.**

```text
Input       Output
4 12        5
6 12 18 5
```

T = 12 par paanch groups qualify karte hain. Akele 6 ka score 6 hai, aur 5 wale har group ka common block 1 hai.

## Samasya samjho

- Group ka common block uske loads ka gcd hai.
- Score length se badhta hai par gcd girne par girta hai.

> **Note:** Lamba group fail ho sakta hai aur usse bhi lamba pass, isliye two pointers nahi chalte.

## Hal tak pahuncho

### Example 1: score jo girta aur phir uthta hai

Loads 6, 2, 2, 2 aur T = 6 lo. Pehle group ka score 6, phir 2 meters par 4, 3 par 6, 4 par 8.

**Kyun ye example?** Isse dikhta hai ki sahi ends ek lagataar hissa nahi hote.

### Brute force

Har start aur har end try karo. 70000 meters par ye karib 2.4 billion groups hain.

### Optimal

Aakhri meter `r` fix karo. Start left le jaane par gcd sirf ghatta hai, aur har badlav use kam se kam aadha karta hai, to zyada se zyada lagbhag 30 values hain. Same gcd wale starts ek block banate hain. `r` ke blocks `r - 1` ke blocks se banao: `a[r]` ke saath gcd lo aur barabar padosi jodo. Gcd `g` wale block me start tab qualify karta hai jab length kam se kam `T / g` (upar round) ho, yaani block ke sabse left wale starts. Sparse table aur binary search se bhi yahi blocks milte hain.

## Code likho

Input padho, `countGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meter-groups-worth-a-bulk-cont-run]]

Time complexity O(n log A) hai aur extra space O(log A) hai.

Aam galti: two pointers lagana jaise score sirf badhta ho.

**Fix end ke liye gcd ki bas kuch hi values hoti hain, har ek ko ek block maano.**
