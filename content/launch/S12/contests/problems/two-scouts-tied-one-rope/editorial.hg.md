## Samasya

**Sabse kam steps batao jisme dono scouts ek saath apne flags par hon.**

```text
Input     Output
2 3 4     4
1 1 2 1
1 3 2 3
...
...
```

Asha column 1 se column 3 jaati hai aur Bilal bhi, dono 2 steps. 4 length ki rassi kabhi tight nahi hoti, to 4 steps kaafi hain aur isse kam namumkin hai.

## Samasya samjho

- Ek step me sirf ek scout chalta hai.
- Rassi row aur column differences ke sum ko `L` tak rokti hai.
- Scouts kabhi ek cell me nahi hote, to aamne saamne jagah nahi badal sakte.

> **Note:** Dono flags par ek hi moment me khada hona hai. Ek scout ko doosre ko raasta dene ke liye flag se hatna pad sakta hai.

## Hal tak pahuncho

### Example 1: ek side cell wala corridor

5 cells ka corridor lo jisme teesre cell ke upar ek extra cell hai. Asha cell 2 me aur Bilal cell 3 me hai, aur unke flags ulte hain. Bilal upar extra cell me jaata hai, Asha neeche se nikal jaati hai, aur Bilal uske peeche utar aata hai.

**Kyun ye example?** Dono ke akele wale shortest raaste ek doosre ko kaatte hain. Sirf pocket se swap mumkin hota hai.

### Brute force

Pairs ki table rakho aur use baar baar sudhaaro jab tak badalna band na ho. Ye har pair ko kai baar dekhta hai, lambe mazes ke liye slow hai.

### Optimal

Dono cells se ek state banao. Har state se har scout ke 4 moves try karo aur wahi rakho jo khaali, alag aur rassi ke andar hon. Har move ka cost 1 hai, to breadth first search sabse kam steps deta hai. Rassi Bilal ke liye zyada se zyada 60 offsets deti hai, to karib 220000 states hain.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-scouts-tied-one-rope-run]]

Time complexity O(R · C · L^2) hai aur extra space O((R · C)^2) bytes, or O(R · C · L^2) with offsets hai.

Aam galti: har scout ka path akele nikaal kar dono lengths jod dena.

**Jab do chalne wale ek doosre ko rokte hon, to unke pair par search karo.**
