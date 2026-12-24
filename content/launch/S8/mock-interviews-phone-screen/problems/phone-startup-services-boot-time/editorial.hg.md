## Samasya

**Batao saari services kab khatam hoti hain, ya kabhi shuru na hone wali gino.**

```text
Input         Output
4 3           80 0
30 50 20 10
1 3
2 3
3 4
```

Service 3 ko 1 aur 2 dono ka intezaar hai, to wo 50 par shuru hoti hai, jo 30 aur 50 me baad wala hai. Wo 20 ms chalti hai, aur service 4 10 ms aur jodti hai.

## Samasya samjho

- Azaad services saath saath chalti hain; unke time jodte nahi.
- Service apni sabse der wali pehli service ka intezaar karti hai.
- Atki services me wo bhi hain jo sirf kisi gole par nirbhar hain.

> **Note:** Finish time 3·10^13 tak ja sakta hai.

## Hal tak pahuncho

### Example 1: alag lambai ke do raaste

Times 4, 1, 1, 1 aur rules `1 4`, `2 3`, `3 4` lo. 1 wala raasta service 4 tak time 4 par pahunchta hai, 2 aur 3 wala time 2 par. Service 4 4 par shuru hokar 5 par khatam.

**Kyun ye example?** Time me lamba raasta yahan kam services wala hai.

### Brute force

Saari services par ghoomo aur jinki pehle wali ho chuki hain unhe khatam karo, jab tak kuch badle. Ulte number wali chain me har service ke liye ek sweep, karib ek billion steps.

### Optimal

Har service ke baaki intezaar gino. Zero walon ko queue me daalo. Queue se nikalte hi uska finish time pakka hai; use har agli service ko begin time ke roop me do, sabse bada rakho, aur unki ginti ghatao. Jo zero ho jaaye wo queue me aati hai. Jo kabhi na aaye wo gole me ya gole ke peeche hai.

## Code likho

Input padho, `bootTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-startup-services-boot-ti-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: maximum ki jagah aakhri processed rule se begin time lena.

**Dependency ke kram me chalo, aur jo kabhi free na ho wo atka hai.**
