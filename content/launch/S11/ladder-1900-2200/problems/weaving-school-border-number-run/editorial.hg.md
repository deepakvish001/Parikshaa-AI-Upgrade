## Samasya

**Har bunkar ke school me lagatar design numbers ki sabse lambi run batao.**

```text
Input     Output
4         4 2 1 1
1 3 4 2
1 1 2
```

Founder ke school me 1, 2, 3 aur 4 hain. Bunkar 2 ke school me 3 aur 2 hain. Bunkar 3 aur 4 ke paas ek ek number hai.

## Samasya samjho

- School matlab bunkar ka subtree.
- Dohraya hua number run me sirf ek baar ginta hai.
- Run ke numbers alag alag branches se aa sakte hain.

> **Note:** Teacher ka number hamesha student se chhota hai, isliye sizes ek ulte pass me jud jaati hain.

## Hal tak pahuncho

### Example 1: do branches jo ek doosre ko poora karti hain

Founder ka design 3 hai. Uske do students ke designs 2 aur 4 hain. Design 2 wale student ne design 1 wale bunkar ko bhi sikhaya. To pehle student ke school me 2 aur 1 hain, run 2. Doosre school me 4 hai, run 1. Founder par 3 left ki run 1, 2 aur right ke 4 ko jodta hai, to 4.

**Kyun ye example?** Ek naya number do branches ki do runs ko chipka sakta hai, isliye teacher ka jawab students ke jawabon ka max nahi hai.

### Brute force

Har bunkar ka school ikattha karke sort karo. 60000 bunkaron ki lambi line par ye lagbhag 10^10 steps hai.

### Optimal

Ek school banate waqt numbers sirf add hote hain, isliye run ko apni length sirf dono siron par chahiye. Naya number `x`, `x - 1` par khatam aur `x + 1` se shuru run ki length padhta hai, aur unka jod plus 1 dono naye siron par likhta hai. School banane ke liye sabse bade student ke arrays rakho aur sirf baaki branches jodo. Koi bunkar dobara tabhi judta hai jab wo chhoti branch me ho, aur tab school kam se kam dugna hota hai, to har bunkar O(log n) baar judta hai.

## Code likho

Input padho, `longestRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:weaving-school-border-number-r-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ek number do baar add karna. Purani length phir padhi jaati hai aur run asli se lambi ban jaati hai.

**Jab sirf additions hon to dono siron ki length kaafi hai, aur sabse bada child dobara nahi banta.**
