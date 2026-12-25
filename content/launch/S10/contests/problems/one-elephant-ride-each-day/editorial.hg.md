## Samasya

**Sabse chhoti daily walking limit batao jisse raasta zyada se zyada `d` dino me khatam ho, har din ek hissa free.**

```text
Input         Output
6 2           11
6 7 5 6 8 5
```

Do dino me best cut teesre hisse ke baad hai. Tab dono din 11 minute chalte hain, aur koi bhi doosra cut ek din ko zyada chalata hai.

## Samasya samjho

- Din ka free hissa hamesha uska sabse lamba hissa chunna best hai.
- To din ka kharch uska sum minus maximum hai.
- `T` 0 bhi ho sakta hai, aur ek hisse se bahut bada bhi.

> **Note:** `d` se kam din allowed hain, aur zyada din lene se kabhi nuksaan nahi.

## Hal tak pahuncho

### Example 1: do lambe hisse saath-saath

Times 2, 9, 9, 2 aur do din lo. Sab ek din me ho to 22 - 9 = 13 chalna hai. Dono nau ke beech kaatne par `2 9` aur `9 2` milte hain, har din bas 2. To jawab 2 hai, 9 se bahut kam.

**Kyun ye example?** Jawab sabse lambe hisse se bahut chhota hai, to search wahan se shuru nahi ho sakti.

### Brute force

Prefix aur din wali table se raaste ke har cut ko try karo. Isme karib `d · n^2` steps hain, 100000 hisson ke liye bahut zyada.

### Optimal

`T` tay karo. Din me hissa jodne se sum `x` badhta hai aur maximum zyada se zyada `x`, to kharch kabhi kam nahi hota. Isliye har din ko jitne hisse le sake lene chahiye: isse din sabse kam lagte hain. Ek pass me din gino. Agar wo `d` se zyada nahi to `T` chalta hai, aur har bada `T` bhi. `T` ko 0 aur saare times ke sum ke beech binary search karo.

## Code likho

Input padho, `minLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-elephant-ride-each-day-run]]

Time complexity O(n log S), S is the sum of all times hai aur extra space O(1) besides the input hai.

Aam galti: poore raaste ke sabse lambe hisson par pehle sawari karna, ya search sabse lambe hisse se shuru karna.

**Jab hisse ka kharch hisse ke saath sirf badhta hai, to jawab par search karo aur greedy bharo.**
