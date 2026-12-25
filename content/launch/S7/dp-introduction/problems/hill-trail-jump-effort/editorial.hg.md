## Samasya

**Camp 1 se camp n tak chalne ka sabse kam kul height fark batao.**

```text
Input                    Output
6 2                      40
100 140 110 130 95 120
```

Chhe camps ki best mehnat 0, 40, 10, 30, 25 aur 40 hai, to group ko 40 chahiye.

## Samasya samjho

- Ek din 1 se k camps aage le jaata hai.
- Jo camps beech me nikal gaye, unki mehnat nahi lagti.
- Sirf har din ke shuru aur ant ki height ginti hai.

> **Note:** Ye wahi sabse saste raaste wali table hai, bas ab har cell ke paas k choices hain.

## Hal tak pahuncho

### Example 1: chaar camps, k = 2

Heights 5, 9, 6, 8. Camp 1 ka 0. Camp 2 ka 4. Camp 3 = 0 + 1 aur 4 + 3 me chhota, to 1. Camp 4 = 4 + 1 aur 1 + 2 me chhota, to 3.

**Kyun ye example?** Camp 4 ka best raasta camp 3 se hai, seedha camp 2 se nahi.

### Brute force

Har din ki har possible lambai try karo. Raaston ki ginti exponential badhti hai, to ye bas thode camps par chalta hai.

### Optimal

Aakhri din camp i se pehle ke k camps me se kisi ek se aaya. Uski mehnat us camp ka best + height ka fark hai. Un camps par minimum lo. n = 30000 aur k = 100 par ye lagbhag teen million steps hain.

## Code likho

Input padho, `leastEffort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hill-trail-jump-effort-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: har din sabse paas height wale camp par jaana.

**Jab cell k jagahon se aa sakta hai, to saari k try karo aur best rakho.**
