## Samasya

**Widths maanne wali k grades ki sabse badi list print karo.**

```text
Input         Output
6 3           9 5 8
4 9 2 7 5 8
1 3 1 2 1 1
```

Grade 9 se 3 crates ki chain ban sakti hai, to wahi pehle liya. Uski width 3 agle pick ko position 5 par le jaati hai. Wahan 5 pehle aata hai, phir 8, aur dono chahiye.

## Samasya samjho

- `d[i]` us crate se gina jaata hai jo tum lete ho.
- Line ka order nahi badalta.
- `-1` ka matlab hai ki sabse lambi chain bhi k se chhoti hai.

> **Note:** Bada grade bekaar hai agar uske baad kaafi crates na aa sakein.

## Hal tak pahuncho

### Example 1: do barabar grades, alag widths

Grades 6, 6, 2, 3, widths 3, 1, 1, 1 aur k = 2 lo. Grade 6 wale dono crates se shuru ho sakta hai. Pehla position 4 khali karta hai, doosra position 3. Doosra behtar hai: uske baad 2 ya 3 dono mil sakte hain, to jawab 6 3 hai.

**Kyun ye example?** Isse dikhta hai ki sabse bade grades me se leftmost hamesha sahi nahi hota.

### Brute force

k positions ke har set ko try karo. 60000 crates ke liye ye ginti hazaaron digits ki hai.

### Optimal

Pehle `chain[i] = 1 + after[i + d[i]]` nikaalo, jahan `after[j]` position j ya baad se sabse lambi chain hai. Jab r picks baaki hon, to crate tabhi chalega jab uski chain kam se kam r ho. Pehla grade sabse bada hona chahiye, isliye sabse bada chalne wala grade lo. Barabar grades me sirf khali position `i + d[i]` matter karti hai, aur sabse chhoti wali sabse zyada choices chhodti hai. r ghatne par aur crates chalne lagte hain; unhe heap me daalo aur khali position se pehle walon ko hata do.

## Code likho

Input padho, `bestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-crate-row-with-gaps-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: tie ko position se todna. Jab saari widths barabar thi tab sahi tha, yahan galat hai.

**Pehle dekho ki baaki ho sakta hai, phir jitna chaaho greedy bano.**
