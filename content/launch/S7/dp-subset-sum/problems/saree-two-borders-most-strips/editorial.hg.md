## Samasya

**Poori pattiyon se do barabar borders banao jisme pattiyon ki ginti zyada se zyada ho.**

```text
Input       Output
5           4
2 2 2 2 9
```

2 cm ki chaar aur 9 cm ki ek patti hai; chaar chhoti pattiyon se 4 aur 4 cm ke borders bante hain.

## Samasya samjho

- Kuch pattiyan bina use ke reh sakti hain.
- Sirf pattiyon ki ginti matter karti hai, border ki lambai nahi.
- Jawab 0 matlab koi barabar pair nahi banta.

> **Note:** Ek total ki haan ya na table kaafi nahi, kyunki borders ek saath do hain.

## Hal tak pahuncho

### Example 1: paanch pattiyon wala chhota box

Pattiyan 1, 1, 2, 5 aur 9. Borders 2 aur 1 + 1 barabar hain aur teen pattiyan lete hain. Kya 5 ka jodidar ban sakta hai? Baaki se zyada se zyada 4 banta hai, to nahi. Jawab 3.

**Kyun ye example?** Isse dikhta hai ki sabse lambi pattiyan bahar reh sakti hain.

### Brute force

Har patti ko teen me se ek jagah do. 100 pattiyon par ye 3^100 tareeke hain.

### Optimal

Ek hi farak wale borders aage ek jaisa behave karte hain, to sirf farak `d` aur uske liye sabse zyada pattiyan rakho. `x` lambai ki nayi patti bahar rehti hai, lambe border me judkar `d + x` banati hai, ya chhote me judkar `|d - x|`. Copy me likho taaki patti ek baar lage. Aakhir me farak 0 par jawab hai, aur khaali choice 0 deti hai.

## Code likho

Input padho, `mostStrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saree-two-borders-most-strips-run]]

Time complexity O(n · S), S is the total length hai aur extra space O(S) hai.

Aam galti: pattiyon ki ginti ki jagah border ki lambai maximise karna.

**Do groups me aksar sirf farak hi state hota hai.**
