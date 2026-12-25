## Samasya

**End stations ki har jodi ke liye nikaalo ki depot se do dauden kam se kam kitne stations share karengi, aur in numbers ka sum do.**

```text
Input   Output
6 6     3
1 2
1 3
2 4
3 4
4 5
4 6
```

Station 4 tak 2 se ya 3 se pahunch sakte hain, par 5 aur 6 tak sirf 4 se. To 4, 5 aur 6 ki teen jodiyan 4 ko share karti hain, aur kuch bhi forced nahi.

## Samasya samjho

- End station bhi shared ho sakta hai: line par `b` ki daud `a` se guzar sakti hai.
- Depot nahi gina jaata.
- Links one-way hain aur koi daud wapas nahi aati, to har daud ek simple path hai.

> **Note:** Station `v` ko `a` ke liye **forced** kaho agar `a` ki har daud `v` se guzarti hai. Station `a` khud ke liye forced hai.

## Hal tak pahuncho

### Example 1: ek line aur ek shortcut

Links 1-2, 2-3, 3-4 aur 1-3 lo. Station 3 par 2 ko chhod kar pahunch sakte hain, to 2 sirf khud ke liye forced hai. Station 3, station 3 aur 4 ke liye forced hai. Jodi 3, 4 ek station share karti hai, baaki jodiyan koi nahi. Jawab 1 hai.

**Kyun ye example?** Station 2, 3 aur 4 ki ek daud par hai, phir bhi uski zaroorat kabhi nahi padti.

### Brute force

Saare stations ki saari dauden likho aur jodi dar jodi milao. Unki ginti exponentially badhti hai.

### Optimal

Jo station dono ends ke liye forced hai wo shared hoga hi. Baaki sabse bacha ja sakta hai: ek ke baad ek aane wale do forced stations ke beech koi akela station raasta nahi rokta, to do alag dauden milti hain. Isliye `s(a, b)` dono ke liye forced stations ki ginti hai. Forced stations ek tree banate hain. Stations par travel order me chalo: `v` ka parent un saare stations ka lowest common ancestor hai jinse `v` me link aata hai. Phir station `v` theek apne subtree ke liye forced hai aur `size · (size - 1) / 2` jodiyan deta hai.

## Code likho

Input padho, `sharedStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-trains-fewest-shared-stati-run]]

Time complexity O((n + m) · log n) hai aur extra space O(n + m) hai.

Aam galti: sirf shortest dauden dekhna. Kisi station se bachne wali daud lambi ho sakti hai.

**Do paths ka sabse chhota overlap wahi hai jo dono ends ko dominate karta hai, to dominator tree ke subtrees me jodiyan gino.**
