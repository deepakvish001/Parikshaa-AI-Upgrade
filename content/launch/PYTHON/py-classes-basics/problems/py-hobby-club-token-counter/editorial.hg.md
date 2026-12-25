## Samasya

**Aisi club class likho jiski member list apni ho aur token counter saare clubs ka saanjha.**

```text
Input      Output
6          1
N art      2
N chess    art: asha
J 1 asha   chess: ravi
J 2 ravi   2
L 1
L 2
```

Asha art club join karti hai aur token 1 paati hai. Ravi chess club join karta hai aur token 2 paata hai, kyunki roll common hai. Har list mein ek naam hai, aur aakhri line 2 dikhati hai.

## Samasya samjho

- Members apne hain: ek hi student kai clubs mein ho sakta hai.
- Tokens saanjhe hain: wo kabhi dobara shuru nahi hote, naya club khulne par bhi nahi.
- Usi club ko dobara join karne par `0` milta hai aur token kharch nahi hota.

> **Note:** program `HobbyClub.issued` seedha class se padhta hai.

## Hal tak pahuncho

### Example 1: der se khula club

Drama club kholo; `meena` join karti hai aur 1 paati hai. `john` join karta hai aur 2 paata hai. Ab music club kholo. Uski list khaali hai aur `issued` abhi bhi 2 hai. `meena` music join karti hai aur 3 paati hai. Wo dono clubs mein hai, do tokens ke saath.

**Kyun ye example?** beech mein club kholne se pata chalta hai ki list nayi bani aur counter bacha raha.

### Brute force

Class ke bina ek counter variable aur lists ki ek list se kaam ho jaata hai. Class wale version ko bhi wahi do tarah ka data rakhna hai: ek har club ka aur ek sabka.

### Optimal

Class body ki value ek hi baar banti hai. Counter ke liye ye sahi hai aur list ke liye galat. Isliye `members = []` `__init__` mein jaata hai, jahan har naya club apni list banata hai. Counter class body mein rehta hai aur `HobbyClub.issued += 1` se badhta hai. `self.issued += 1` class ki value padhta hai, ek jodta hai aur result object par rakh deta hai, isliye class ki value kabhi nahi badalti. `student in self.members` check sirf ek list mein chalta hai.

## Code likho

Ek `HobbyClub` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(q) hai.

Aam galti: list ko class body mein rakhna; tab ek club join karne wala student sab clubs mein dikhta hai.

**Har value ke baare mein poochho ki wo ek object ki hai ya class ki.**
