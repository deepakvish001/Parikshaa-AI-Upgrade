## Samasya

**Function sirf un calls mein number kaise pooche jinmein number pass nahi hua?**

```text
Input   Output
3       7/1 take=1
1 1 7   7/2 take=2
1 1 7   7/1 take=1
2 1 7   2 1
```

Teeno calls sirf scene deti hain. Unit 1 scene 7 ke liye do baar poochti hai aur 1 aur 2 paati hai; unit 2 ki apni ginti hai aur use 1 milta hai.

## Samasya samjho

- Poochna ek side effect hai: `nextTake` ki har call ek number kharch karti hai, to ek bekaar call baad ke jawab badal deti hai.
- `0` aur `null` asli values hain jo caller ne chuni hain.

> **Note:** label default ke baad wala take use karta hai, kachcha argument nahi.

## Hal tak pahuncho

### Example 1: do naye takes ke beech ek retake

Naye unit par `slate(3)` call karo: take missing hai, to `nextTake(3)` chalta hai aur 1 deta hai; label `3/1` banta hai. Ab `slate(3, 1)`: take maujood hai, default skip hota hai, kuch kharch nahi hota. Phir `slate(3)` dobara poochta hai aur 2 paata hai, 3 nahi.

**Kyun ye example?** beech wali call dikhati hai ki skip hua default koi asar nahi karta.

### Brute force

`arguments.length` dekho aur har value ko `if` se jaancho. Cost wahi hai, har call par constant time, par code lamba hai aur saaf likha `undefined` bhoolna aasaan hai, jo argument mein gina jaata hai.

### Optimal

Kaam parameter list mein rakho: `take = nextTake(scene)` aur phir `scene` aur `take` se bana label. JavaScript default ko call ke waqt, left se right, aur sirf value `undefined` hone par evaluate karta hai. Isliye sawaal theek tabhi poocha jaata hai jab chahiye, aur doosra default bana hua take dekhta hai. Har call constant time leti hai.

## Code likho

Input padho, `makeSlate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `take || nextTake(scene)` likhna, jo 0 wala take phenk deta hai, ya pehle poochna aur baad mein chunna, jisse numbers barbaad hote hain.

**Default wo code hai jo call par chalta hai, aur sirf tab jab argument `undefined` ho.**
