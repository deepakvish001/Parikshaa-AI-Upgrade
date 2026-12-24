## Samasya

**Aisa sabse lamba raasta dhoondho jiske dono sire meter box hon.**

```text
Input    Output
6 3      10
1 4 5
1 2 3
2 3 20
2 4 4
2 5 6
5 6 50
```

Sirf joints 1, 4 aur 5 ginte hain. Unke raaste 7, 9 aur 10 m hain. Joints 3 aur 6 tak ke lambe raaste allowed nahi.

## Samasya samjho

- Sire meter wale joints hone chahiye; beech me kuch bhi ho sakta hai.
- Lambai metres me judti hai.
- Do joints ke beech theek ek raasta hai.

> **Note:** Do walk wala idea tab bhi chalta hai jab sire sirf marked joints hon.

## Hal tak pahuncho

### Example 1: bina meter wali lambi branch

Line 1-2-3-4 lo, lambai 2, 2 aur 50, meters 1 aur 3 par. Raasta 1-3 4 m hai. Joint 4 tak 54 m hai par joint 4 par meter nahi, to jawab 4.

**Kyun ye example?** Isse dikhta hai ki aam longest path yahan galat jawab deta hai.

### Brute force

Har meter se tree chalo aur doosre meter tak sabse badi doori rakho. 40000 meters par ek arab se zyada steps.

### Optimal

Kisi bhi meter se saari doori nikaalo. Sabse door meter `A` lo. `A` se doori nikaalo aur kisi meter tak sabse badi doori lo. Ye isliye chalta hai ki kisi bhi shuruaat se sabse door marked node, longest marked pair ka ek sira hota hai.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-cable-run-between-two-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehli walk me sabse door joint lena chahe uspar meter na ho.

**Do-walk method ko un nodes tak seemit karo jo sire ban sakte hain.**
