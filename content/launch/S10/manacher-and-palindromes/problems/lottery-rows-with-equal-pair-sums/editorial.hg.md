## Samasya

**Kam se kam `k` tickets wale wo blocks gino jinke dono siron se andar ki taraf liye gaye saare pair sums barabar hain.**

```text
Input       Output
5 3         2
1 4 2 5 3
```

`1 4 2 5` me 1 + 5 = 6 aur 4 + 2 = 6 hai. `4 2 5 3` me 4 + 3 = 7 aur 2 + 5 = 7 hai. Poori row ke jod 4, 9 aur 4 hain, to wo nahi chalti.

## Samasya samjho

- Block padosi tickets ka ek lagataar hissa hai.
- Ek block ke andar jod same hona chahiye; alag blocks ke jod alag ho sakte hain.
- Sirf kam se kam `k` tickets wale blocks ginne hain.

> **Note:** 2 tickets wale block me ek hi jod hai, isliye wo hamesha paired hai.

## Hal tak pahuncho

### Example 1: barabar steps wali row

`2 5 8 11` lo. Pair sums 13 aur 13 hain. Differences 3, 3, 3 hain, jo dono taraf se same padhe jaate hain. Is row ka har block chalta hai.

**Kyun ye example?** Barabar steps chhote numbers ke saath jod aur differences ka rishta saaf dikhate hain.

### Brute force

Har block lo aur uske saare pair sums nikaalo. 100000 tickets me karib 5 billion blocks hain, aur har ek par chalna padta hai, to ye bahut slow hai.

### Optimal

Do padosi jod barabar hain jab `a[l] + a[r] = a[l+1] + a[r-1]`. Isko ghumao to `a[l+1] - a[l] = a[r] - a[r-1]` milta hai. Yaani pehla difference aakhri ke barabar hai, aur andar ki taraf bhi yahi chalta hai. `k` tickets wale block me `k - 1` differences hote hain, to difference list me kam se kam `k - 1` length ke palindromes gino. Differences ke beech separator daalo aur har center par sabse lamba palindrome radius `r` rakho. Mirror trick se ye O(n) ho jaata hai. Us center ki lengths `r, r - 2, ...` hain, to `r ≥ k - 1` ho to `(r - k + 1) // 2 + 1` jodo.

## Code likho

Input padho, `pairSumRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-rows-with-equal-pair-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ginti ko 32-bit integer me rakhna. Barabar numbers par ye karib 5 billion hoti hai.

**Dono siron se jod wali condition aksar differences me chhupa palindrome hoti hai.**
