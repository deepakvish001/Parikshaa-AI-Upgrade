## Samasya

**Kaunsi innings quick hain, aur wo kiske naam hain?**

```text
Input        Output
4 30         2
asha 45 30   asha
ravi 30 31   dev
dev 30 30
sonu 29 10
```

asha ne 30 balls mein 45 aur dev ne 30 balls mein 30 banaye, to dono pass hain. ravi apni balls se ek run peeche hai, aur sonu minimum se ek run peeche.

## Samasya samjho

- Dono test ek hi innings ke liye true hone chahiye.
- "Kam se kam" mein dono test par barabar hona chalta hai.
- Result mein sirf naam hain, poore records nahi.

> **Note:** records ka order hi naamon ka order hai, isliye kuch sort nahi hota.

## Hal tak pahuncho

### Example 1: limit par khadi do innings

`min_runs = 20` aur do records lo: tara ke 20 balls mein 20 runs, aur om ke 40 balls mein 25. tara ke liye `20 >= 20` dono baar true hai, to `tara` list mein jaata hai. om ke liye pehla test true hai par `25 >= 40` false hai, to om bahar. Result `['tara']` hai.

**Kyun ye example?** ek innings dono limit par bilkul barabar hai aur doosri sirf ek test pass karti hai.

### Brute force

Khali list banao, records par loop chalao aur `if` ke andar naam `append` karo. Speed wahi hai, ek hi pass, par chaar lines lagti hain aur list kadam kadam banti hai.

### Optimal

List comprehension seedha batati hai ki nayi list mein kya hoga. `for` se pehle wala hissa wo hai jo rakhna hai, yahan `name`. `for` har tuple ko `name, runs, balls` mein unpack karta hai. Ant wala `if` tay karta hai ki kaunse records shaamil honge. Ye ek vaakya jaisa padha jaata hai aur input waisa hi rehta hai.

## Code likho

Input padho, `quick_knocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: statement "kam se kam" kahe aur tum `>` likh do, to limit par khadi innings kho jaati hain.

**`for` se pehle wala rakho, `if` ke baad wale se chhaanto.**
