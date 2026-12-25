## Samasya

**Din ghatane wale har event ke liye gino ki kitne loan usme late bane.**

```text
Input       Output
5 4         1
3 7 2 9 2   1
1 1 4 2     4
1 2 5 2
2 3 4
1 1 5 5
```

Pehle event me sirf kitab 3 ka loan 0 par pahunchta hai. Doosre me sirf kitab 5 nayi hai, kyunki kitab 3 pehle gin li gayi. Kitab 3 ke 4 din ke saath dobara issue hone ke baad 5 din ghatane se chaar loan late hote hain.

## Samasya samjho

- Loan us pal gina jaata hai jab uske bache din 0 ya kam ho jaate hain.
- Late loan dobara issue hone tak chup rehta hai.
- Type 2 events kuch print nahi karte.

> **Note:** Ghataye gaye dinon ka jod 32-bit number se bahut aage nikal jaata hai, isliye hataayi hui kitab ki value soch kar chuno.

## Hal tak pahuncho

### Example 1: chaar kitabon ka ek block

Din 6, 2, 9, 4 lo. Sabse 3 din ghatao to 3, -1, 6, 1 bachte hain. Sabse chhoti value -1 hai, to neeche jaate hain, ek late kitab milti hai aur use hata dete hain. Ab minimum 1 hai. 1 din aur ghatao to 2, late, 5, 0. Walk phir theek ek kitab dhoondhta hai.

**Kyun ye example?** Block ek lazy step me badalta hai, aur hum neeche tabhi jaate hain jab minimum bataye ki kuch report karna hai.

### Brute force

Har event me poori range par loop chalao. 30000 kitabon par 30000 events yaani karib 900 million steps.

### Optimal

Kitab har issue ke baad ek hi baar 0 paar karti hai, to kul notice zyada se zyada n + q hain. Itne kam hain ki har ek tak chal kar ja sakte ho. Segment tree me minimum bache din rakho. Event range ko cover karne wale O(log n) nodes par lazy subtraction karta hai. Un me tab tak neeche jao jab tak minimum 0 ya kam hai. Leaf par kitab gino aur use bahut badi value de do taaki minimum use dekhe hi nahi. Dobara issue karte waqt raaste ke pending values neeche bhejo, naye din likho, aur minimum phir se banao.

## Code likho

Input padho, `overdueNotices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-fine-notice-once-per-l-run]]

Time complexity O((n + q) log² n) hai aur extra space O(n) hai.

Aam galti: purane subtractions neeche bheje bina leaf me naye din likh dena. Wo baad me naye loan par gir jaate hain.

**Jab har element kuch hi baar report ho sakta hai, to har report tak chal kar jaana sasta hai.**
