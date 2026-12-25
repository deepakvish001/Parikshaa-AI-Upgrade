## Samasya

**Kaunsi classes yaad rakhti hain ki ward ke kis bed par kaun hai?**

```text
Input      Output
2 1 6      1
1 1 ali    2
1 1 bina   -1
1 1 ali    1
2 1 ali    1:- 2:bina
3 1        1:-
3 2
```

`ali` aur `bina` beds 1 aur 2 bharte hain. `ali` ka doosra admit refuse. Discharge ke baad bed 1 `-` dikhata hai, aur ward 2, jo use nahi hua, ek khaali bed dikhata hai.

## Samasya samjho

- Bed number array index se ek zyada hai.
- Naam sirf usi ek ward mein dhoondha jaata hai.

> **Note:** sabse chhota khaali number jeetta hai, chahe wo abhi abhi khaali hua ho.

## Hal tak pahuncho

### Example 1: beech mein gap

Teen beds par `p`, `q` aur `r` hain. `q` ka discharge 2 return karta hai aur ward `1:p 2:- 3:r` dikhta hai. `s` admit karne par 2 milta hai. `p` ko dobara admit karne par `-1`.

**Kyun ye example?** isse dikhta hai ki shuru se scan karne par khaali hua bed phir mil jaata hai.

### Brute force

Har ward ke liye `main` mein string array naam rakh leta, par search aur printing har request ke liye dobara likhni padti, aur koi bhi array mein likh sakta tha.

### Optimal

`Bed` ek private naam rakhta hai, khaali ho to `null`. `Ward` pehle array banata hai aur phir har jagah ek `Bed` banata hai; doosra step chhoda to pehla use `NullPointerException` deta hai. `admit` pehle naam dhoondhta hai, phir pehla khaali bed leta hai. `toString` array par chalta hai aur har bed ka apna `toString` use karta hai. Naam `equals` se compare karo, `==` se nahi.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: counter rakhna aur hamesha agla bed dena. Pehle discharge tak chalta hai, phir khaali bed kabhi use nahi hota.

**Objects ka array references rakhta hai, to use karne se pehle har object banao.**
