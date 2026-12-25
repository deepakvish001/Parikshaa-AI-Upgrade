## Samasya

**Har report ke liye best walk nikaalo jab sirf ek box ki value nayi hai.**

```text
Input    Output
2 3 2    16
4 -1 3   24
2 5 -6
1 2 2
0 1 10
```

Pehli report walk 4, 2, 5, 2, 3 se 16 deti hai. Doosri report ke liye table phir se purani hai, aur upar wali row me 10 se 24 milte hain.

## Samasya samjho

- Walk ek khula path hai: kahin bhi shuru aur khatam ho sakta hai, par khud se nahi milta.
- Har report pehli table se shuru hoti hai.
- Walk par kam se kam ek box hai.

> **Note:** Badla hua box value kho bhi sakta hai. Tab use chhodne wali walk jeet sakti hai, chahe pehle wo doosre number par thi.

## Hal tak pahuncho

### Example 1: teen boxes ki ek row

Values 5, -2, 4 lo aur aakhri ko `x` karo. Is box se jaane wali walks uski apni value jodne se pehle zyada se zyada `5 - 2 = 3` laati hain. Use chhodne wali walks zyada se zyada 5 laati hain. To jawab `max(5, 3 + x)` hai: x = 1 par 5 aur x = 6 par 9.

**Kyun ye example?** Har box ke do numbers har report ka jawab de dete hain.

### Brute force

Har report ke liye saari walks try karo. Unki ginti exponentially badhti hai.

### Optimal

Pehle ek walk ka DP: khule ends brackets hain, aur sign 3 wala end us tukde ka hai jiska doosra end final hai. Aise ends zyada se zyada do hain. Pahunch wali states aur moves har row me same hain, isliye unhe ek baar likho. Aage chalo aur har box se pehle har state ka best total rakho. Peeche chalo aur best baaki nikaalo. Jo move box `t` use karta hai, uske liye aage wala plus baaki ek walk hai jisme `t` ki value nahi hai; sabse bada `through[t]` hai. Chhodne wale moves `avoid[t]` dete hain. Report ka jawab `max(avoid[t], through[t] + x)` hai.

## Code likho

Input padho, `bestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bee-box-walk-one-value-changes-run]]

Time complexity O(r · c · S + q), S ≤ 1130 moves of the 625 border states hai aur extra space O(r · c · S) hai.

Aam galti: purani best walk se compare karna. Ho sakta hai wo usi box se jaati ho jo kharaab hua.

**Usi states par aage aur peeche chalna ek cell ke har badlav ka jawab de deta hai.**
