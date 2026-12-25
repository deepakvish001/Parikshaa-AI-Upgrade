## Samasya

**Step limits ke andar sabse saste naye bed heights batao, sabse chhota plan pehle.**

```text
Input     Output
4         5
5 9 4 4   5 6 6 4
1 0 -2
2 3 -1
```

Steps +1 se +2, phir 0 se +3, phir -2 se -1 allowed hain. Plan 5 6 6 4 teeno maanta hai aur reach 2 ko 3 aur reach 3 ko 2 badalta hai.

## Samasya samjho

- `lo_i` aur `hi_i` reach `i` se reach `i+1` ke step ko baandhte hain; negative matlab neeche jaana.
- Heights purani heights ki range se bahar ja sakti hain.
- Sirf ek plan maana jayega: saste plans me sabse chhota.

> **Note:** Plan hamesha milta hai, kyunki har window me kam se kam ek value hai.

## Hal tak pahuncho

### Example 1: do barabar reaches aur ek forced step

Purani heights 3 3 aur step theek 2. Plan (t, t+2) hai, kharch |t-3| + |t-1|. t 1 se 3 tak har kharch 2 hai, to sabse chhota plan 1 3 hai.

**Kyun ye example?** Kai plans barabar hain, to tie rule faisla karta hai.

### Brute force

Peeche se saari heights ki table bharo. Heights lakhon me hain, to ye bahut slow hai.

### Optimal

g_i(x) ko reaches i se n ka sabse sasta kaam maano jab h_i = x ho. Ye convex hai. [x+lo, x+hi] me best agli height lene se girte corners -hi aur chadhte corners -lo se khiskte hain; phir |x - a_i| jodo. Do heaps aur har ek ka ek lazy shift kaafi hai. g_i ka sabse chhota minimiser left heap ka top hai. Aage chalte waqt allowed heights ek window hain aur g_i convex hai, isliye stored minimiser ko window me clamp karna hi best hai.

## Code likho

Input padho, `bedPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-bed-step-limits-plan-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: cost ko aage se banana. Tab plan peeche ki taraf banta hai aur sabse chhoti aakhri height milti hai, pehli nahi.

**Jab sabse chhoti pehli value chahiye, to door wale end se banao.**
