## Samasya

**Chit ka sabse lamba run aur use shuru karne wala sabse chhota student batao.**

```text
Input         Output
6             6 6
2 3 1 3 4 5
```

Students 1, 2, 3 gol pass karte hain. Student 4, 3 ko deta hai, 5 wala 4 ko aur 6 wala 5 ko. To runs 4, 5 aur 6 hote hain aur student 6 jeetta hai.

## Samasya samjho

- Shuru karne wala student run me ginta hai.
- Jise chit doosri baar milti hai wo dobara nahi ginta.
- Har student ka theek ek agla student hai, to start se raasta tay hai.

> **Note:** Har student ka ek hi agla ho, to har raasta ek loop me khatm hota hai.

## Hal tak pahuncho

### Example 1: do ki tail, do ka loop

1, 2 ko de, 2, 1 ko de, 3, 1 ko de aur 4, 3 ko de. Students 1 aur 2 ka run 2. Student 3 ka student 1 se ek zyada, yaani 3. Student 4 ka student 3 se ek zyada, yaani 4.

**Kyun ye example?** Dono niyam dikhte hain: loop par barabar values, aur tail par ek-ek jodna.

### Brute force

Har student se holders ke set ke saath chit follow karo. Ek bade loop par 100000 × 100000 steps.

### Optimal

Bina hal wale student se arrows follow karo aur path me har ek ki jagah yaad rakho. Hal wale student par, ya is path par pehle se maujood student par ruko. Path par ho to uski jagah se end tak ek loop hai, sabko loop ki length do. Phir bacha path peeche se nikaalo: har ek ko agle ka run plus ek. Har student ek hi baar handle hota hai.

## Code likho

Input padho, `longestChit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-run-of-a-passed-chit-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: loop members ko `next + 1` dena. Loop ke saare members ka run same hota hai.

**Ek-arrow wale graph me pehle loop pakdo, phir tails par peeche se gino.**
