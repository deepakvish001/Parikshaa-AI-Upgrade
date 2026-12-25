## Samasya

**Wo pehla poora second batao jab tak alag speed wale riders ke beech kam se kam k mulaqatein ho chuki hon.**

```text
Input    Output
3 10 3   8
0 5 8
3 1 1
```

Tez rider dono dheere riders ko lap karta hai; beeps seconds 2.5, 4 aur 7.5 par aati hain, to teesri second 8 tak sunayi deti hai.

## Samasya samjho

- Saare riders ek hi disha me ghoomte hain; mulaqat ke liye sirf speed ka fark matter karta hai.
- Har jodi ki har baar paar karna ek beep hai.
- Jawab poore second tak upar round hota hai.

> **Note:** Karib 10^9 beeps ho sakti hain, isliye unhe ek ek karke nahi banaya ja sakta.

## Hal tak pahuncho

### Example 1: chhote track par do riders

Track lambai 10 lo, rider A position 7 par speed 3, rider B position 2 par speed 1, aur `T = 8`. Track kholne par A 31 par aur B 10 par hai. 31 = 3·10 + 1 aur 10 = 1·10 + 0 likho. Lap ka fark 2 hai. A ki jagah 1, B ki jagah 0 se peeche nahi hai, to kuch nahi ghatta. Start par B, A se peeche tha, aage nahi, to kuch judta bhi nahi. Is jodi ki 2 beeps hain: seconds 2.5 aur 7.5 par.

**Kyun ye example?** Isse dikhta hai ki laps lagbhag mulaqatein gin dete hain, aur do sudhaar kahan check hote hain.

### Brute force

Har jodi ke milne ke pal banao aur sort karo. 2 · 10^8 jodiyan aur 10^9 tak beeps hain.

### Optimal

T badhne par beep ginti ghatti nahi, to T ko lagbhag k·L tak binary search karo. Sabki speed se sabse chhoti speed ghatao; mulaqatein nahi badaltin. Speed se sort karo. Jodi me i dheema, j tez ho to ginti unke gap se paar hue L ke multiples hain, jo `q_j - q_i` hai, `r_j < r_i` ho to 1 kam, aur `x_j < x_i` ho to 1 zyada, jahan `x + vT = qL + r`. Aakhri term T par depend nahi karta. Pehle ko running total se aur doosre ko r par Fenwick tree se jodo.

## Code likho

Input padho, `kthBeep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:the-pager-on-the-kth-meeting-run]]

Time complexity O(n log n · log(k · L)) hai aur extra space O(n + L) hai.

Aam galti: Bhool jaana ki tez rider se peeche shuru hone wala ek extra pehli mulaqat deta hai.

**Circle par mulaqatein line par gap ke paar kiye L ke multiples hain, aur inhe ek saath gina ja sakta hai.**
