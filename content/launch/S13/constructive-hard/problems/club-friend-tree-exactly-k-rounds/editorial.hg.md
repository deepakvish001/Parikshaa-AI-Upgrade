## Samasya

**Har `K` ke liye zyada se zyada 110 members aur theek `K` rounds wala tree banao.**

```text
Input   Output
1       5
7       1 2
        1 3
        1 4
        4 5
```

Line 1, 4, 5 ke 3 rounds hain, aur member 1 ke do aur dost total ko 7 karte hain: khaali round, chaar akeli jodiyan aur do double jodiyan.

## Samasya samjho

- Round dost jodiyon ka set hai jisme koi member common nahi.
- Khaali round bhi ginte hain, isliye akele member ka 1 round hai.
- `K` `10^18` tak hai, isliye ek member ko ginti kai guna karni hogi, sirf 1 jodna kaafi nahi.

> **Note:** 110 se kam members chalte hain, aur tree sabse chhota hona zaroori nahi.

## Hal tak pahuncho

### Example 1: K = 5 ka tree

Ek member se shuru karo: `(x, y) = (1, 1)`. Ek dost jodo: `(2, 1)`. Ek dost jodo aur use root banao: `(3, 2)`. Phir se: `(5, 3)`. Yaani 4 members ke 5 rounds hain.

**Kyun ye example?** Har step purana `y` `x` me jodta hai, aur hum chunte hain ki agla `y` kaunsa number ho.

### Brute force

Trees ke saare pairs `(x, y)` likhna `K` = 100 ke aas paas tak chalta hai aur `10^18` ke liye kabhi khatam nahi hota.

### Optimal

`x` saare rounds hain aur `y` wo jisme root free hai. Root ka naya dost `(x + y, y)` deta hai. Agar wo dost root ban jaaye to `(x + y, x)` milta hai. Ulta dekho to ye `(K, y)` par ghatane wala Euclid algorithm hai. Wo `(1, 1)` par tabhi khatam hota hai jab greatest common divisor 1 ho, aur use utne members chahiye jitna quotients ka jod hai. Golden ratio ke paas shuru ke saare quotients 1 hote hain. Isliye `K / 1.618` ke aas paas ke `y` try karo, paas wale pehle, jab tak jod 110 tak na aa jaaye. Phir steps ko aakhir se chalao.

## Code likho

Input padho, `friendTrees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:club-friend-tree-exactly-k-rou-run]]

Time complexity O(t · w · log K), w is the number of values tried hai aur extra space O(1) besides the tree hai.

Aam galti: sirf ek `y` try karna, jiska `K` ke saath common factor ho sakta hai.

**Euclid algorithm ko ulta padho to wo cheezein banata hai.**
