## Samasya

**Line ko n - 1 baar padho aur jo mile use print karo.**

```text
Input   Output
5       111221
1
```

`1` se padhte hain "ek 1", to `11`. Phir "do 1" se `21`, "ek 2, ek 1" se `1211`, aur use padhne par `111221`.

## Samasya samjho

- Sirf padosi barabar digits ek block banate hain.
- Nayi line pairs se banti hai: length, phir digit.
- 10 ya zyada ki length do characters leti hai.

> **Note:** Seedha line n dene wala koi formula nahi, isliye uske pehle ki har line banani padti hai.

## Hal tak pahuncho

### Example 1: lambe block wali pehli line

`777777777777` se shuru karo, yaani baarah 7. Line 2 `127` hai: length 12, phir digit 7. Line 3 size ek ke teen block padhti hai aur `111217` deti hai.

**Kyun ye example?** Length 12 do characters leti hai, aur agli baar wo aam digits ki tarah padhe jaate hain.

### Brute force

Lines ek ke baad ek banao, har line ko blocks me kaato. Yahi natural tareeka hai; galti tab hoti hai jab pichhli line recursive calls se baar baar banayi jaaye.

### Optimal

Sirf current line rakho. `i` ko block ke shuru par rakho aur `j` ko tab tak badhao jab tak digit same hai. `j - i` aur digit jodo, phir `i` ko `j` par le jao. Ye `n - 1` lines ke liye karo. Line har baar lagbhag 30 percent badhti hai, to total kaam aakhri line ki length ka kuch guna hai.

## Code likho

Input padho, `lineAt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-festival-chant-nth-lin-run]]

Time complexity O(total length of all lines) hai aur extra space O(length of line n) hai.

Aam galti: length ko ek hi character me likhna, jo 10 ya zyada ke block par fail hota hai.

**Jab har term pichhle se banta hai, to wahi rakho aur agla banao.**
