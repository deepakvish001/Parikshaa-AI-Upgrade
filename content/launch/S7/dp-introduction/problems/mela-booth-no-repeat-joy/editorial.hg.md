## Samasya

**Har din ek booth chuno, padosi dinon par repeat nahi, aur sabse badi kul khushi lao.**

```text
Input   Output
4       28
8 6 2
9 3 1
2 8 7
5 4 4
```

Har din ke baad totals (8, 6, 2), (15, 11, 9), (13, 23, 22) aur (28, 26, 27) hain. Sabse bada 28 hai.

## Samasya samjho

- Har din theek ek booth.
- Sirf padosi din ek-doosre ko rokte hain.
- Pehle din koi rok nahi.

> **Note:** Sirf din ka number nahi batata ki kal kya allowed hai. Aaj ka booth state ka hissa hona chahiye.

## Hal tak pahuncho

### Example 1: do din

Din 1 me 5, 4, 1 aur din 2 me 6, 1, 1 hai. Din 2 ke baad jhoole ka total 6 + 4 = 10, kathputli ka 1 + 5 = 6, aur chaat ka 1 + 5 = 6. Jawab 10.

**Kyun ye example?** Din 1 par best booth lene se sirf 5 + 1 = 6 milta.

### Brute force

Har plan try karo. Ye lagbhag 3 guna 2 ki power n hain, to 100000 din namumkin hain.

### Optimal

Teeno numbers ko aaj us booth par khatam hone wale plan ka best total maano. Aaj ka booth apni khushi kal ke baaki do numbers me bade wale me jodta hai. Badalne se pehle teeno purani values se nikaalo. Sirf ek din peeche chahiye.

## Code likho

Input padho, `bestJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-booth-no-repeat-joy-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har din ka best booth greedy tareeke se chunna.

**Aakhri choice ko state me rakho, aur har choice ka ek best value rakho.**
