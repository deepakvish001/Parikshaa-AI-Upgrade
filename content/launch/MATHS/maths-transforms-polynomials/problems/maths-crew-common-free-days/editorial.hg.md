## Samasya

**Senior wali `k` actors ki crews gino, is hisaab se ki wo kitne din saath free hain.**

```text
Input   Output
3 3 2   0 0 2 0
7 3 6
1 0 0
```

Akela senior do juniors me se ek ke saath jaata hai, aur har pair ke theek do common din hain.

## Samasya samjho

- `free[i]` ka bit `j` batata hai ki actor `i` din `j` ko free hai ya nahi.
- Crew ke common din uske numbers ka AND hain.
- Bina senior wali crew nahi ginti.

> **Note:** S ke supersets ka sum matlab un saare masks ki values jodna jinme S hai. Iska inverse unhe ek-ek bit karke wapas hata deta hai.

## Hal tak pahuncho

### Example 1: do din aur do ki crews

Numbers 3, 1 aur 1 lo, pehla senior, aur k = 2. Din 0 wale set me 3 actors aur 2 juniors hain, to 3 - 1 = 2 crews me wo hai. Dono din wale set me 1 actor hai, to koi crew nahi. To 2 crews ke paas theek din 0 hai.

**Kyun ye example?** Ye sabse chhote case par "kam se kam" se "theek" wala step dikhata hai.

### Brute force

k actors ka har group try karo. 100000 actors me groups itne zyada hain ki list nahi ban sakti.

### Optimal

Superset transform se har din-set S ke saare din free actors aur juniors gino. Phir `C(c,k) - C(j,k)` senior wali crews S par free hain. Common set T wali crew T ke andar ke har S me gini gayi, to inverse transform sirf exact sets chhodta hai. Unhe size se jodo.

## Code likho

Input padho, `crewCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-crew-common-free-days-run]]

Time complexity O(n + m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: pehle ek senior chunna aur phir k - 1 aur log, jisse crew har senior ke liye ek baar gin jaati hai.

**Pehle "kam se kam" wale sets gino jahan chunna aasaan hai, phir "theek" me ulto.**
