## Samasya

**Tree ki branch ke liye lagataar serial numbers ke runs ki ginti rakho jab crates swap hote hain.**

```text
Input       Output
5 4         2 1 1
1 1 2 2
3 1 5 2 4
2 2 0
1 1 5
2 2 0
2 1 0
```

Stations 2, 4 aur 5 par pehle 1, 2 aur 4 hain, to slip me do ranges. Station 1 aur 5 ke swap se 3 branch me aata hai aur ranges jud jati hain.

## Samasya samjho

- Range lagataar numbers ka sabse lamba run hai.
- Branch kabhi nahi badalti; sirf crates chalte hain.
- Kaam ki jodiyan `(k, k+1)` hain, `k` 1 se `n − 1` tak.

> **Note:** `s` numbers ke set me `p` padosi jodiyan andar hon to theek `s − p` ranges hain.

## Hal tak pahuncho

### Example 1: ek branch, chaar numbers

Branch me 3, 4, 5 aur 9 hain. Chaar numbers aur do padosi jodiyan, (3,4) aur (4,5). To 4 − 2 = 2 ranges. Agar 9 ko bahar ke 6 se swap karein to jodi (5,6) banti hai aur ek range bachti hai.

**Kyun ye example?** Isse dikhta hai ki ginti sirf swap hue numbers ko chhune wali jodiyon se badalti hai.

### Brute force

Har sawal par branch jama karo, sort karo aur breaks gino. Lambi chain me 30000 sawalon me har ek par 30000 numbers.

### Optimal

Jodi ke dono crates `v` ki branch me tabhi hain jab unka lowest common ancestor us branch me ho. To har jodi ko us station par ek point do. Jawab branch size minus branch ke points hai, aur Euler tour branch ko Fenwick tree ka segment bana deta hai. Numbers `a` aur `b` ka swap sirf jodiyan `a−1`, `a`, `b−1`, `b` badalta hai: unke points hatao, swap karo, wapas jodo. Heavy-light heads common ancestor jaldi dete hain, aur parent ke number chhote hone se recursion nahi chahiye.

## Code likho

Input padho, `answerDispatcher` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:serial-number-ranges-under-sta-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: `a` aur `b` padosi hon to jodi do baar ginna. Har prabhavit jodi ek hi baar lo.

**Blocks ginna matlab toote links ginna.**
