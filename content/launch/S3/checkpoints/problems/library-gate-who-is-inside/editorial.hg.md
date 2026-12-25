## Samasya

**Odd baar swipe karne wale students dictionary order me batao.**

```text
Input                        Output
5                            3
ravi meena ravi kabir isha   isha kabir meena
```

Ravi do baar aata hai aur ja chuka hai. Isha, Kabir aur Meena ek ek baar aate hain, to andar hain, dictionary order me.

## Samasya samjho

- Swipe se sirf naam milta hai.
- Pehla swipe matlab andar, doosra bahar, aur aise hi aage.
- Jawab sorted hona chahiye.

> **Note:** Har naam ke swipes odd hain ya even, bas yahi matter karta hai.

## Hal tak pahuncho

### Example 1: wapas aane wala student

Swipes bina, arun, bina, bina lo. Set {bina}, phir {arun, bina}, phir {arun}, phir {arun, bina} banta hai. Jawab arun aur bina.

**Kyun ye example?** Teesra swipe dikhata hai ki gaya hua student wapas aa sakta hai.

### Brute force

Har naam ke liye poori list dobara gino. 100000 alag naam hon to das billion comparisons.

### Optimal

Andar wale naamo ka set rakho. Har swipe par naam ho to nikaalo, warna daalo. Ant me set sort karke print karo.

## Code likho

Input padho, `stillInside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-gate-who-is-inside-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aisi language me set ke order me print karna jahan set ka koi order nahi hota.

**Har event par palatne wale switch ke liye set sahi tool hai.**
