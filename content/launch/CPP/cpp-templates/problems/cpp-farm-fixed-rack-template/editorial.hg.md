## Samasya

**Aisi ek array class kaise likho jiska element type aur size dono class use karne wala chunta hai?**

```text
Input            Output
8                ok
1 put 2 5        ok
1 put 4 5        2 7
1 best           10
1 sum            no
1 put 7 9        ok
3 put 1 gauri    motigauri gauri
3 trial 0 moti   -
3 get 0
```

Ande ke slots `2` aur `4` mein `5` hai; tie slot `2` ko jaata hai aur sum `10` hai. Slot `7` `0..6` ke bahar hai. Trial sirf copy mein `moti` aur `gauri` jodta hai, isliye `get 0` `-` print karta hai.

## Samasya samjho

- Har rack type ke liye `N` fixed hai, to na `new` chahiye na `vector`.
- Slot number negative ya bahut bada ho sakta hai, aur tab kuch nahi badalna chahiye.

> **Note:** `sum` aur `best` mein saare slots ginte hain, jo kabhi nahi bhare wo bhi.

## Hal tak pahuncho

### Example 1: negative numbers wala rack

Teen slots lo: `-4`, `-2`, `-2`. `best` slot `0` se shuru hota hai. Slot `1` bada hai, to `1` par jaata hai. Slot `2` barabar hai, bada nahi, to wahi rehta hai. Sum `-8` hai.

**Kyun ye example?** sabse badi value negative hai aur do baar aati hai.

### Brute force

`EggRack`, `GrainRack` aur `CowRack` likho, har loop mein `7`, `100`, `4` haath se. Paanch methods ki teen copies, aur ek galat number array ke bahar padh leta hai.

### Optimal

`template <class T, int N>` mein doosra parameter type nahi, value hai. Member `T items[N]{}` object ke andar rehta hai, `T()` se shuru hota hai aur object ke saath copy hota hai. Har method `N` tak loop chalata hai. `put` aur `get` array chhoone se pehle `i < 0` aur `i >= N` ko mana karte hain, aur `best` sirf strictly badi value par aage badhta hai.

## Code likho

Ek `Rack` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * N) hai aur extra space O(N) hai.

Aam galti: sabse badi value ko `0` se shuru karna, jo har slot negative hote hi fail hota hai.

**Angle brackets wala size har method ko pata hota hai aur use store karne ka kharch nahi.**
