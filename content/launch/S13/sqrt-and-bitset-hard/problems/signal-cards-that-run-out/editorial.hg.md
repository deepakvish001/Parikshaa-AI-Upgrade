## Samasya

**Har wish ke liye wo aakhri minute batao jab ab tak aaye cards theek wahi signals badal sakte hain.**

```text
Input       Output
4 5         6
1 9 1 2 3   0
1 6 2 3 4   9
2 2 1 4
2 1 1
2 3 1 2 3
```

Card {1, 2, 3}, 9 tak, aur {2, 3, 4}, 6 tak, milkar {1, 4} badalte hain, to pehli wish 6 par khatam hoti hai. Sirf signal 1 koi nahi badalta. Aakhri wish ko sirf pehla card chahiye, to 9.

## Samasya samjho

- Card do baar chalane se kuch nahi badalta, isliye sirf use kiye cards ka set maayne rakhta hai.
- Do cards milkar apne signals ka xor badalte hain.
- Saare cards ek hi minute me chalne chahiye, isliye sabse chhoti life ginti hai.

> **Note:** Baad me aane wale cards wish ke liye nahi gine jaate, chahe wo uske jawab se pehle aayen.

## Hal tak pahuncho

### Example 1: zyada jeene wala card

Card {1, 2, 3}, 5 tak jeeta hai aur jagah 3 par baitha hai. Ab {1, 3, 4}, 9 tak, aata hai aur jagah 4 par baithta hai. Phir {2, 3} ek aage bheji hui row ki tarah life 8 ke saath aata hai. Wo jagah 3 par milta hai, zyada jeeta hai aur jagah le leta hai. Dono rows ka xor {1} hai, life 5.

**Kyun ye example?** Lambi row jagah jeetti hai, aur jis jode ko purana card chahiye wo purane card ki life rakhta hai. Kuch khota nahi.

### Brute force

Har wish par saare chalne wale cards se naya basis banao. Hazaron cards aur hazaron wishes ke saath ye billions word steps hain.

### Optimal

Har signal ke liye ek row aur uska aakhri minute rakho: row apne sabse bade signal par baithti hai. Naya card jagah se jagah jaata hai. Agar jagah khaali hai ya uski row bekaar hai, to card wahin rukta hai. Agar card zyada jeeta hai, to wo jagah leta hai aur purani row aage jaati hai. Phir dono ka xor lo aur chhoti life ke saath aage badho. Isliye har minute par zinda rows wo sab banati hain jo zinda cards bana sakte hain. Wish rows ko ek hi tareeke se use kar sakti hai; us raaste ki sabse chhoti life jawab hai. Rows bitsets hain, to ek xor karib 50 word steps hai.

## Code likho

Input padho, `lastMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-cards-that-run-out-run]]

Time complexity O(q · n · n / 64) hai aur extra space O(n · n / 64) hai.

Aam galti: purani row ko uski jagah par rehne dena. Tab wish bahut jaldi khatam hoti dikhti hai.

**Jab cheezein khatam hoti hain, to basis me wo rakho jo sabse zyada jeeti hai.**
