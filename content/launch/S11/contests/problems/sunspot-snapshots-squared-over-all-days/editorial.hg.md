## Samasya

**Jagahon ke har set par sabse kam snapshots ki ginti ka square jodo.**

```text
Input   Output
3 2     16
1 2 5
```

Sirf teen sets, jinme 5 ke saath 1 ya 2 hai, do snapshots maangte hain, to kul 4 saste sets aur teen baar 4 hai.

## Samasya samjho

- Snapshot `L` lambai ka hissa dikhata hai; best plan har snapshot sabse baayein na-dikhe spot se shuru karta hai.
- Same position wali jagahein alag jagahein hain.
- Jawab modulo `998244353` lena hai.

> **Note:** Sets nahi, jagahein gino.

## Hal tak pahuncho

### Example 1: do paas ki jagahein aur ek door ki

Jagahein 0, 1, 10 aur `L = 1`. 0 par snapshot 4 sets me shuru hota hai, 1 par 2 sets me (0 khali), aur 10 par pehle ya doosre snapshot ke roop me. Har start har set me ek hi baar gina jata hai.

**Kyun ye example?** Isse dikhta hai ki koi start sirf pichhle start par depend karta hai.

### Brute force

Saare `2^n` sets try karke har ek ko greedy se dhako. `n = 100000` par ye namumkin hai.

### Optimal

Positions sort karo. Jagah `i` par snapshot tab shuru hota hai jab `i` par spot ho aur pichhle start `j` ke liye `p[j] + L < p[i]` ho. `j` ke hisse ki jagahein free hain, hisse aur `i` ke beech wali khali hain, aur `i` ke baad wali free hain. `ways[i]` aur `order[i]`, yaani snapshot number ka jod, rakho. Naye start ka number pichhle se ek zyada hota hai. Square `2k - 1` ka jod hai, to jagah `i` `(2·order − ways)·2^(n−1−i)` jodti hai. Sahi `j` ek badhta hua prefix banate hain, isliye do chalte sums kaafi hain.

## Code likho

Input padho, `snapshotCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sunspot-snapshots-squared-over-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `K` ka jod nikaal kar aakhir me square karna, ya bhoolna ki purane hisse ki free jagahein ginti dugni karti hain.

**Ginti ka square jodna ho to k-wi cheez ko 2k - 1 weight do.**
