## Samasya

**Tree banane wale program ki wo ek galat line dhoondho jo baar baar chhote dher kaat ti hai.**

```text
Input   Output
1       3
8 1 1   0 4.5 8 4
1 1     -1 0.0 4 3
2 0     -1 0.0 4 1
3 1
4 1
5 0
6 0
7 1
8 0
```

Sirf loan 1 kaatne se ek saaf child aur ek 7 mein 3 kharab wala child banta hai. Diya hua program ise 0.245 deta hai, par uthaya hua loan lagbhag hamesha mile-jule child mein hota hai: 0.429. Cut 4.5 ka 0.375 hai.

## Samasya samjho

- Statement wala random loan kisi child mein utne chance se jaata hai jitna us child ka loans mein hissa hai.
- Leaf ka faisla sawaal ko score dene se pehle hota hai.
- Tie par chhota feature, phir chhota threshold.

> **Note:** Kharab tree koi error nahi deti aur uska training error bhi girta hai. Sirf uska shape, ek loan wali bahut leaves, use pakadwata hai.

## Hal tak pahuncho

### Example 1: das loans

Das loans, 5 kharab. Sawaal A ek kharab loan kaat ta hai: impurities 0 aur 2 · 4/9 · 5/9 = 0.494. Sawaal B 5 aur 5 banata hai, har ek mein ek galat: 0.32 aur 0.32. Seedha average A ko chunta hai (0.247). Expected value A ki 0.444 aur B ki 0.32 hai, isliye B jeetta hai.

**Kyun ye example?** Dono scores mein wahi do impurities hain; sirf weights faisla palat dete hain.

### Brute force

Har threshold ke liye har loan ke child ki impurity jodo. Yahi definition hai, par ek threshold par karib n steps lagte hain: root par ek feature ke 36 million.

### Optimal

Loans ke is jod mein sirf do alag values hain, isliye wo $n_L G_L + n_R G_R$ hai, bhaag $n$. Program mein dono gintiyan columns ki tarah pehle se hain. Dono impurities ke average ki jagah ye weighted average rakho aur baaki waisa hi chhodo.

## Code likho

Input padho, `build_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nodes · p · n log n) hai aur extra space O(n · p) hai.

Aam galti: Iski jagah chhoti sides ko mana kar dena. Chhoti leaves gayab ho jaati hain, par score phir bhi galat hai aur limit ke theek upar wale tedhe cuts chunta hai.

**Child apni rows ki taraf se bolta hai, isliye uske utne hi vote hain jitni uski rows.**
