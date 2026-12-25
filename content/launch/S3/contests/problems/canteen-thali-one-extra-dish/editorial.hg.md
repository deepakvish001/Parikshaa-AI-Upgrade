## Samasya

**Slips ke aise pairs gino jahan ek slip me doosri se theek ek dish zyada ho.**

```text
Input   Output
4 3     4
A..
AB.
AB.
.B.
```

`AB.` se ek dish hatao to `.B.` ya `A..` milta hai. Dono ek ek baar hain, aur `AB.` slips do hain, isliye 4 pairs hain.

## Samasya samjho

- Jagah matter karti hai: `A.` aur `.A` alag slips hain.
- Ek jaisi slips aapas me pair nahi banati, kyunki koi compartment nahi badla.
- Badi slip ki do copies aur chhoti ki teen copies se 6 pairs bante hain.

> **Note:** Har pair me ek badi slip hai, jisme dishes zyada hain. Sirf badi slip se dhoondo to har pair theek ek baar milta hai.

## Hal tak pahuncho

### Example 1: dono taraf copies

`C.`, `C.`, `CD` lo. `CD` se `C` hatao to `.D` milta hai, jo hai hi nahi. `D` hatao to `C.` milta hai, jo do baar hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki text hai ya nahi ye kaafi nahi, us text wali slips ki ginti jodni hai.

### Brute force

Saari pairs compare karo. 100000 slips par karib 5 billion pairs bante hain, jo bahut slow hai.

### Optimal

Ek slip ke neeche zyada se zyada 7 texts hote hain, har dish ke liye ek. Pehle har text ko hash map me gino. Phir har slip lo, ek dish ko dot banao, us text ko map me dekho aur uski ginti jodo. Dish wapas rakho aur agli par jao. Pairs 2.5 billion tak ja sakte hain, isliye total 64 bits ka chahiye.

## Code likho

Input padho, `extraDishPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-thali-one-extra-dish-run]]

Time complexity O(n · k²) hai aur extra space O(n · k) hai.

Aam galti: total ko 32-bit integer me rakhna, ya dish ko string se kaat dena jisse baaki compartments khisak jaate hain.

**Jab string ke padosi kam hon, to saari pairs compare karne ke bajaye padosi banao aur dhoondo.**
