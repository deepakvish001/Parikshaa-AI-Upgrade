## Samasya

**Bina partner wale brackets hatao aur ginti ke saath bacha text print karo.**

```text
Input      Output
a)b(c)d(   2
           ab(c)d
```

Place 1 wale `)` se pehle kuch nahi, aur aakhri `(` ke baad kuch nahi, to 2 brackets hatte hain aur `ab(c)d` bachta hai.

## Samasya samjho

- `(` sirf apne baad wale `)` ke saath pair ban sakta hai.
- Pairing me letters ka koi role nahi, aur wo kabhi nahi hatte.
- Kuch na bache to `-` print karo.

> **Note:** Har akela bracket kam se kam ek removal maangta hai, isliye sirf akele hatana hi sabse kam hai.

## Hal tak pahuncho

### Example 1: aage ek akela opener

`((a)` lo. Pehla `(` wait karta hai, doosra bhi. `)` doosre ko leta hai, jo sabse paas hai. Pehla stack me reh jaata hai aur hat jaata hai, to jawab 1 aur `(a)`.

**Kyun ye example?** Isse dikhta hai ki bacha hua opener hamesha aakhri type kiya hua nahi hota.

### Brute force

Note me aisa `(` dhundte raho jiske baad `)` ho aur beech me koi bina-partner bracket na ho, pair karo aur phir shuru karo. Har khoj poora note padhti hai, to 100000 characters par arbon steps lag sakte hain.

### Optimal

Ek baar padho. Har `(` ki position push karo. `)` aaye to stack khali na ho to pop karo, warna is `)` ko mark karo. Aakhir me stack wali har position mark karo. Bina mark wale characters se jawab banao.

## Code likho

Input padho, `cleanNote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-note-stray-brac-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Extra openers gin kar utne aakhir se hatana. Ginti sahi hoti hai par text galat.

**Jab batana ho ki kaunsa bracket jaayega, to sirf count nahi, positions rakho.**
