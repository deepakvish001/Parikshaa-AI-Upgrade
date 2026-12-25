## Samasya

**Repeats wali sorted list, jo rotate ho chuki hai, uski sabse chhoti value nikaalo.**

```text
Input           Output
7               1
3 3 3 3 1 2 3
```

Heights 3 3 3 3 1 2 3, list 1 2 3 3 3 3 3 me beech se cut laga kar bani hain. Sabse chhoti height 1 hai.

## Samasya samjho

- Circle me ghoomte hue list sorted hai, aur zyada se zyada ek jagah girti hai.
- Heights repeat ho sakti hain aur negative bhi.
- Girawat na ho to ya sab heights barabar hain ya pehli sabse chhoti hai.

> **Note:** Range ke aakhri pole se compare karna tab bhi chalta hai jab range rotate nahi hai. Pehle pole se compare karna nahi chalta.

## Hal tak pahuncho

### Example 1: repeats wala chhota circle

4 4 5 1 4 lo, positions 0 se 4. Beech position 2 hai, height 5, end 4 se badi, to right jao: range 3 se 4. Beech position 3 hai, height 1, 4 se chhoti, to range 3 tak simat jaati hai. Jawab 1.

**Kyun ye example?** End wali value shuru me bhi hai, phir bhi ek strict comparison side chunne ke liye kaafi hai.

### Brute force

Har pole ko shuruaat maan kar check karo ki list wahan se kabhi girti nahi. Isme karib 5 billion comparisons lag sakte hain.

### Optimal

Aisi range rakho jisme sabse chhoti value zaroor ho. Beech, end se bada ho to girawat beech ke baad hai. Chhota ho to beech se end tak sorted hai, to sabse chhota beech par ya pehle hai. Barabar ho to end hata do: beech me wahi value abhi bhi hai, to kuch nahi khota. Ye aakhri case sirf ek pole hatata hai, isliye barabar values me ek chhota pole ho to karib n steps lagte hain.

## Code likho

Input padho, `lowestFlag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-lowest-flag-round-the-run]]

Time complexity O(log n) on usual lists, O(n) in the worst case hai aur extra space O(1) hai.

Aam galti: barabar beech ko left bhejne ke liye `<=` likhna. Girawat right me ho sakti hai, jaise 2 2 2 0 2 me.

**Jab comparison kuch na bataye, to aisa ek item hatao jiski copy maujood hai, jawab safe rehta hai.**
