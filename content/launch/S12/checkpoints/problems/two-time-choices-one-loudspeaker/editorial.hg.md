## Samasya

**Har candidate ke do start times me se ek aise chuno ki koi do announcements overlap na karein.**

```text
Input    Output
3        YES
1 10 5   121
3 20 4
12 1 3
```

Starts 1, 20 aur 12 ke saath teen announcements [1, 6), [20, 24) aur [12, 15) hain.

## Samasya samjho

- Ek announcement us minute shuru ho sakta hai jab doosra khatam hota hai.
- Ek candidate ke do times aapas me kabhi nahi takraate, kyunki ek hi use hota hai.
- Koi bhi sahi plan chalega.

> **Note:** Takraane wale pairs 800 million tak ho sakte hain, to unhe list nahi kar sakte.

## Hal tak pahuncho

### Example 1: majboori wali chain

A 0 ya 4 le, B 0 ya 8, aur C 4 ya 12, sab 4 minute ke. Agar B 0 leta hai, to A ko 4 lena hoga, isliye C ko 12. Koi overlap nahi bachta: [4, 8), [0, 4), [12, 16).

**Kyun ye example?** Isse dikhta hai ki ek chunaav agle ko kaise majboor karta hai, yahi implications likhte hain.

### Brute force

Saare 2^n chunaav try karke check karo. Sirf bahut chhota n chalta hai.

### Optimal

2n intervals me har ek ka ek literal banao; uska opposite usi candidate ka doosra interval hai. Interval x har us interval se takraata hai jiska start [x ka start, x ka end) me hai; takraav ki doosri disha edge ulta karne se aati hai. Sorted starts par segment tree banao jisme helper literal ka matlab hai "neeche kuch nahi chuna": ye dono bachchon ke liye yahi imply karta hai, aur leaf par us interval ka opposite. x ko uski range ke O(log n) nodes se jodo, apni do jagah chhodkar. Har edge ka ulta bhi jodo, strongly connected components nikaalo, aur tabhi fail karo jab koi interval aur uska opposite ek hi component me ho.

## Code likho

Input padho, `planAnnouncements` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-time-choices-one-loudspeak-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: Edges sirf ek disha me jodna.

**Jab ek chunaav poori range rokta hai, to range ke liye helper variables banao.**
