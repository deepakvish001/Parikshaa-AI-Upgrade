## Samasya

**Bill ke chhote badlavon ki list se ek function kaise bane, dono order mein?**

```text
Input         Output
3             115 115
push add 10   steps 2
push add 5
bill 100
```

Dono steps paise jodte hain, to order se farak nahi padta aur dono numbers `115` hain.

## Samasya samjho

- Ek hi list do baar use hoti hai, ek baar har sire se.
- Bina steps wali list ko "kuch mat karo" jaisa chalna hai.

> **Note:** `off` `0` par ruk jaata hai, aur `half` fraction chhod deta hai.

## Hal tak pahuncho

### Example 1: order se bill badalta hai

Steps `off 20` phir `add 5` lo, aur bill `8`. Pehle se aakhri: `8` `0` banta hai, phir `5`. Aakhri se pehle: `8` `13` banta hai, phir `13 - 20` `0` par rukta hai. Jawab `5` aur `0` hain.

**Kyun ye example?** wahi do steps order palatne par alag bill dete hain.

### Brute force

Har step ko word aur number ki tarah rakho aur loop ke andar `if` chain likho, ek baar aage aur ek baar peeche. Chalta hai, par step ka poora logic loop mein phansa rehta hai.

### Optimal

Har step ko lambda banao. `Function.identity()` apna input hi lautata hai, to yahi sahi shuruaat hai aur khali list ka jawab bhi. List par loop mein `all.andThen(s)` `s` ko ab tak ke sab ke baad lagata hai, aur `all.compose(s)` `s` ko sab se pehle. Isliye ek hi loop se dono order milte hain.

## Code likho

Input padho, `inOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s) hai aur extra space O(s) hai.

Aam galti: `andThen` aur `compose` ko ulta samajhna, ya sirf additions se test karna, jahan dono order ek jaise hain.

**`andThen` matlab "mere baad", `compose` matlab "mujhse pehle".**
