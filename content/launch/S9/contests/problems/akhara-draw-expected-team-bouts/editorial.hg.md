## Samasya

**Random knockout me ek rank-range ke pehelwano ki kushtiyon ki expected ginti dhundho.**

```text
Input   Output
2 3     2
1 1     665496237
2 2     332748120
3 4
```

4 wale draw me champion do baar ladta hai. Rank 4 ek baar. Rank 2 aur 3 final me 2/3 aur 1/3 chance se pahunchte hain.

## Samasya samjho

- Zyada strong pehelwan hamesha jeetta hai.
- `k` jeet wala pehelwan agli kushti bhi ladta hai, jab tak wo champion na ho.
- Sum ki expected value, expected values ka sum hai.

> **Note:** n rounds hain, to pehelwan zyada se zyada n kushti ladta hai.

## Hal tak pahuncho

### Example 1: aath ka draw, rank 3

Rank 3 ek baar to ladta hi hai. Wo round 2 me tab pahunchta hai jab pehla opponent 7 me se 5 kamzor me se ho, chance 5/7. Round 3 me tab jab uske 4 wale block ke baaki 3 pehelwan sab kamzor hon, chance C(5,3) / C(7,3) = 10/35. Expected ginti 1 + 5/7 + 2/7 = 2 hai.

**Kyun ye example?** Isse har round block ke ek chunaav jaisa dikhta hai.

### Brute force

Pehelwano ka har kram khelo. Ye N! kram hain, aath pehelwano ke aage namumkin.

### Optimal

Rank `x` wala pehelwan kushti `k+1` tab ladta hai jab wo `k` kushti jeete, yaani jab uske block ke baaki `m = 2^k - 1` pehelwan sab `N - x` kamzor walon me se hon. Chance `C(N - x, m) / C(N - 1, m)` hai. `x` par `l` se `r` tak sum karo: hockey-stick identity se `C(N - l + 1, m + 1) - C(N - r, m + 1)` milta hai. Ye `k` = 0 se n - 1 tak karo. N tak factorial pehle bana lo, to ek jodi n steps leti hai.

## Code likho

Input padho, `expectedBouts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:akhara-draw-expected-team-bout-run]]

Time complexity O(N + q · n), N = 2^n hai aur extra space O(N) hai.

Aam galti: range ki har rank par loop chalana, ya kushti ki jagah jeet ginna.

**Har round ko alag gino, aur binomials ek step me jodo.**
