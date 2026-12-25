## Samasya

**Barabar length ke do din-hisson ki sabse badi length batao jo zyada se zyada k dino par alag hon.**

```text
Input   Output
1       4
udsud
uusuu
```

k = 1 ke saath udsu aur uusu sirf doosre din alag hain, to 4 chalta hai. Paancho din me do farak hain, isliye jawab 4.

## Samasya samjho

- Dono hisse barabar length ke aur lagaataar hain.
- Unke shuruaati din alag ho sakte hain.
- `k` un dino ko ginta hai jahan dono letters barabar nahi.

> **Note:** Exact match wali table kaafi nahi, kyunki kuch farak allowed hain.

## Hal tak pahuncho

### Example 1: beech me ek alag din

`dduu` aur `dsuu` lo, k = 1. Ek hi shuruaat: din 1 match, din 2 alag, din 3 aur 4 match. Chaar dino me ek farak, to jawab 4. k = 0 hota to best sirf do din `uu` hote.

**Kyun ye example?** Isse dikhta hai ki ek allowed farak do chhote match ko ek lambe hisse me jod deta hai.

### Brute force

Har shuruaati jode se aage chalo jab tak farak k ke andar hai. 1500 din aur lambe hisson par ye karib ek billion steps hai.

### Optimal

Shift fix karo, yaani shuruaati dino ka antar. Ab pehli mandi ka din `i + t` doosri ke din `j + t` se milta hai. Is ek line par `k` tak farak wali sabse lambi window chahiye. Right sira ek ek aage badhao aur farak gino. Jab ginti `k` se upar ho, left sira badhao aur farak nikaalte jao. Har shift apni length jitna kharch karta hai, to saare shifts milakar karib `n · m`.

## Code likho

Input padho, `almostSame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-price-boards-few-odd-days-run]]

Time complexity O(n · m) hai aur extra space O(1) hai.

Aam galti: sirf ek hi shuruaati din dekhna, ya har farak par ginti reset kar dena.

**Shift fix karo, phir ye ek line par window wala sawaal hai.**
