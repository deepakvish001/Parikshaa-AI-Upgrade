## Samasya

**Saare gharon ke upar wala sabse neeche ka gaon aur wahan tak chali sadkon ka total batao.**

```text
Input               Output
8                   2 4
1 2 3 4 5 -1 -1 6
3
6 4 5
```

Sample 1 me gaon 4 ke neeche do ghar hain (4 aur 6), aur gaon 2 ke neeche teeno. To 2 meeting place hai. 6 wala kisan 2 sadak chalta hai, baaki 1-1, kul 4.

## Samasya samjho

- Ghar apne upar wale raaste par khud bhi gina jaata hai.
- Saare gharon ke upar wale gaon mukhya gaon se ek line banate hain.
- Total me har kisan ka raasta judta hai, to saajhi sadak kai baar gini jaati hai.

> **Note:** Meeting wala gaon khud bhi ghar ho sakta hai, aur wo kisan kuch nahi chalta.

## Hal tak pahuncho

### Example 1: neeche se ginti

`1 2 3 4 5 6 7` lo, ghar 4, 5 aur 7. Gaon 4, 5 aur 7 ke paas 1-1. Gaon 2 ko 2 milte hain aur gaon 3 ko 1. Gaon 1 ko 3 milte hain, yaani sab. Wahi meeting place hai. Total neeche ki sadkon par 1 + 1 + 1 aur upar 2 + 1, yaani 6.

**Kyun ye example?** Do kisan 2 se 1 wali sadak saath chalte hain, to wo do baar ginti hai.

### Brute force

Har gaon ko har ghar se chadhkar test karo, phir raaste jodo. Hazaron gharon aur lambi line me ye bekaar hai.

### Optimal

Har ghar ko ginti 1 do. Gaon ko neeche se upar dekho aur har ginti parent me jodo. Is kram me pehla gaon jiski ginti `k` ho wahi meeting place hai. Jis gaon ki ginti `k` se kam hai uske upar wali sadak theek utne kisan chalte hain, to wo ginti total me jodo. Ek pass, O(n).

## Code likho

Input padho, `meetingPlace` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-meeting-place-on-the-h-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf pehle do gharon ka meeting place nikaalna, ya saajhi sadak ek baar ginna.

**Har subtree ki ginti batati hai ki group kahan milega aur kitna chalega.**
