## Samasya

**Alag hostels ke padosiyon ko swap karke ban sakne wali sabse chhoti roll number line batao.**

```text
Input     Output
4         7 4 9 2
1 2 1 2
9 7 2 4
```

Hostel 1 me 9 phir 2 hai aur hostel 2 me 7 phir 4. Pehli jagah 9 ya 7 ko milti hai, 7 chhota hai. Doosri jagah 9 ya 4 ko, 4 chhota hai. Phir 9 aur 2 aate hain.

## Samasya samjho

- Swap se ek hi hostel ke do students ka order kabhi nahi badalta.
- Har wo order ban sakta hai jo har hostel ka apna order rakhe.
- Saare roll numbers alag hain, to sabse achhi line ek hi hai.

> **Note:** Poora sort karna allowed nahi: chhota roll number usi hostel ke bade ke peeche band ho sakta hai.

## Hal tak pahuncho

### Example 1: bade ke peeche band chhota number

Hostel 1 me roll 8 phir 1 aur hostel 2 me roll 5 lo. Aage 8 ya 5 aa sakta hai, to 5 pehle. Phir 8, phir 1. Jawab 5 8 1 hai, jabki 1 sabse chhota roll hai.

**Kyun ye example?** Sirf ulte order wale padosiyon ko swap karne wala 8, 1, 5 se shuru karta hai, use koi swap nahi milta, aur 8 1 5 par ruk jaata hai.

### Brute force

Har line se har allowed swap try karo aur mili hui sabse chhoti line rakho. Lines factorial ki tarah badhti hain, to ye sirf lagbhag 8 students tak chalta hai.

### Optimal

Hostels aisi queues hain jinka apna order pakka hai, aur tum unhe jod rahe ho. Har hostel ke aage wale student ko roll number ke hisaab se min-heap me daalo. Sabse chhota nikalo, likho, aur usi hostel ka agla student daalo. Har student heap me ek baar aata aur jaata hai, to kaam `O(n log n)` hai.

## Code likho

Input padho, `bestLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-line-hostel-friends-swap-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: chhote number ko tabhi aage badhana jab wo bade ke bagal me ho, jo jaldi atak jaata hai.

**Jab groups apna order rakhte hain aur aapas me aazaad mil sakte hain, to fronts se queues merge karo.**
