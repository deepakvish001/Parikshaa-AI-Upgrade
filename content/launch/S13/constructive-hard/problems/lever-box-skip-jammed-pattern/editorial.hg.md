## Samasya

**`f` ke alawa har pattern par ek baar jaao, ek baar me ek lever palat kar, `a` se `b` tak.**

```text
Input     Output
3 0 5 2   0 4 6 7 3 1 5
```

Patterns 0 aur 5 me upar levers ki ginti even hai, aur 2 me odd, isliye walk ho sakti hai. Pehle even numbers 0, 4, 6 aate hain, phir lever 1 palatta hai, aur 7, 3, 1, 5 aate hain.

## Samasya samjho

- Walk ke do padosi ek lever me alag hain, isliye unki parity alag hai.
- `f` ke bina uski parity me doosri parity se ek pattern kam hai.

> **Note:** Walk me odd ginti ke patterns hain, isliye wo badi parity class me shuru aur khatam hoti hai. Agar `a` ya `b` ki parity `f` wali hai, to jawab `-1` hai.

## Hal tak pahuncho

### Example 1: do levers

`a` = 1, `b` = 2 aur `f` = 0 lo. Baaki sirf pattern 3 hai. Walk 1, 3, 2 chalti hai: lever 2 upar jaata hai, phir lever 1 neeche.

**Kyun ye example?** Ye wahi base case hai jis tak har bada box pahunchta hai.

### Brute force

Flips par backtracking 4 levers tak chalti hai, par 6 ya zyada ke liye adhoori walks ki ginti har hadd paar kar jaati hai.

### Optimal

Aisa lever lo jo `a` aur `b` me alag hai; wo patterns ko do hisson me baantta hai. `f` wala hissa hamari hi problem ki chhoti copy hai. Doosra hissa poora hai, aur alag parity wale kisi bhi do ends ke beech poori walk isi tarah baant kar banti hai. Maano `a`, `f` wale hisse me hai: `a` ki parity wale kisi `c` tak chalo, lever palto, aur poora hissa `b` tak chalo. Maano `f`, `b` ke saath hai: poora hissa `a` ke padosi `c` tak chalo jiski crossing `b` nahi hai. Do free levers hon to aisa `c` hamesha milta hai.

## Code likho

Input padho, `leverWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lever-box-skip-jammed-pattern-run]]

Time complexity O(2^n) hai aur extra space O(2^n) hai.

Aam galti: ye na dekhna ki crossing `b` par na pade. Tab doosre hisse ko ek hi pattern par shuru aur khatam hona padta.

**Parity batati hai kab, aur ek sahi crossing lever batata hai kaise.**
