## Samasya

**Stalls ka sabse sasta lagaataar hissa batao jisme khareed list kram se poori ho sake.**

```text
Input       Output
abxab       4 4
ab
5 9 1 2 2
```

Line abxab hai aur list ab. Stall 1 aur 2 ka kiraya 5 + 9 = 14 hai. Stall 4 aur 5 ka 2 + 2 = 4 hai. Koi hissa isse sasta nahi, to 4 aur position 4 print karte hain.

## Samasya samjho

- Hissa lagaataar hai, aur uske har stall ka paisa lagta hai.
- List ki cheezein kram se milni chahiye, saath saath hona zaroori nahi.
- Sabse chhota hissa sabse sasta ho ye zaroori nahi.

> **Note:** Har kiraya positive hai, isliye hissa badhne se kabhi sasta nahi hota.

## Hal tak pahuncho

### Example 1: lamba par sasta

Line `pqppppq`, list `pq` aur kiraye 90, 90, 1, 1, 1, 1, 1 lo. Pehle do stalls ka chhota hissa 180 ka hai. Stall 6 aur 7 ka 2 hai. Stall 3 se 7 ka 5 hai, wo bhi 180 se bahut kam. To length se daam ka pata nahi chalta.

**Kyun ye example?** Isse sirf sabse chhoti window dhoondhne ki aadat tootti hai.

### Brute force

Har stall se shuru karke list poori hone tak chalo. 100000 stalls par ye billions steps ho sakta hai.

### Optimal

Aakhri stall tay ho to best pehla stall sabse baad wala hai, kyunki extra stalls sirf kiraya badhate hain. `start[j]` rakho: sabse baad wala start jahan se pehli `j` cheezein ab tak mil sakti hain. Stall `i` par `start[0] = i` karo, phir lambe se chhote `j` ki taraf, matching letter par `start[j-1]` ko `start[j]` me copy karo. Jab `start[m]` ho aur stall aakhri cheez beche, to prefix sums se kiraya nikaalo.

## Code likho

Input padho, `cheapestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-shelf-stretch-for-lis-run]]

Time complexity O(n · m) hai aur extra space O(n + m) hai.

Aam galti: chhote se lambe ki taraf update karna, jisse ek stall do cheezein de deta hai.

**Positive daam ho to har prefix ka latest start rakho.**
