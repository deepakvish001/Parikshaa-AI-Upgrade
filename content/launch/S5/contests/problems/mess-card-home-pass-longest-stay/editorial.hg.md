## Samasya

**Wo sabse lamba run nikalo jiska kharcha, uske andar `m` dinon ka ek block free karne ke baad, `B` tak ho.**

```text
Input       Output
5 2 5       3 1
4 6 7 2 9
```

Sample 1 me din 1 se 3 wale run me sirf din 1 ke paise lagte hain; har lamba run mehenga hai.

## Samasya samjho

- Free din lagataar hote hain aur run ke andar hi.
- `m` ya kam dinon ka run free hai.
- Barabar length par sabse pehla start jeetta hai.

> **Note:** Total lagbhag 8 * 10^13 tak jaata hai, to 64-bit number lo.

## Hal tak pahuncho

### Example 1: beech me ek bada daam

Daam `2 9 3 1`, pass 1 din ka, card 5. Din 1: pass se free. Din 1 se 2: 2 do. Din 1 se 3: pass 9 par, 5 do. Din 1 se 4: 6 lagta hai, to start din 2 par jaata hai aur `9 3 1` ke 4 lagte hain. Sabse lamba din 1 se 3 din hai.

**Kyun ye example?** Run badhne ke saath pass ki jagah badalti hai, to use pehle se fix nahi kar sakte.

### Brute force

Har run aur pass ki har jagah try karo. Ye lagbhag n^3 hai aur 80000 dinon ke liye bahut dheema.

### Optimal

Pass ke saath kharcha total minus andar ka sabse bada `m` din wala block hai, aur run badhane par ye kabhi ghatta nahi. Isliye right end ek din aage badhao aur left end sirf aage. Har naya block sum aisi deque me daalo jisme sums ghatte hain; left end se pehle shuru hone wale block aage se niklo. Front hi bachat hai.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mess-card-home-pass-longest-st-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pass ko sabse mehenge block ke bajaye sabse mehenge ek din par lagana.

**Deque me sirf array values nahi, block sums bhi rakh sakte ho.**
