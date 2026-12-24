## Samasya

**Wo channels gino jinke neeche ki demand capacity se zyada hai.**

```text
Input       Output
5           0
1 2 3 4 5
1 2 13
2 3 7
2 4 4
1 5 6
```

Loads 9, 3, 4 aur 5 hain, capacities 13, 7, 4 aur 6. Channel 2-4 theek bhara hua hai, jo allowed hai.

## Samasya samjho

- Channel par gaon 1 se door wali taraf ke har gaon ka load hota hai.
- Gaon 1 kisi channel par load nahi daalta.
- Sirf capacity se strictly zyada ginte hain.

> **Note:** Capacity har channel ki alag hai, to har channel ki apni limit hai.

## Hal tak pahuncho

### Example 1: ek branch jo overflow karti hai

Gaon line 1-2-3 me, needs 2, 3, 4 aur capacities 6 aur 5. Neeche wale channel par 4 hai, theek. Upar wale par 3 + 4 = 7, jo 6 se zyada. Jawab 1.

**Kyun ye example?** Upar wala channel do kadam neeche wale gaon ki wajah se fail hota hai, to sirf padosi dekhna kaafi nahi.

### Brute force

Har channel ko baari baari kaato aur kate hue sab gaon ki zaroorat jodo. 40000 channels par ye lagbhag ek arab steps hain.

### Optimal

Gaon sabse door se paas ki taraf visit karo. Jab kisi gaon par pahunchte ho, uska total poora ho chuka hota hai: parent wale channel ki capacity se milao, phir parent me jodo. 64-bit sum surakshit hai.

## Code likho

Input padho, `overloaded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:channels-asked-to-carry-too-mu-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `>=` se milana, ya sirf channel ke paas wale gaon ki zaroorat lena.

**Tree edge par flow uske neeche ke subtree ka jod hota hai.**
