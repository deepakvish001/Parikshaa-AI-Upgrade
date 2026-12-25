## Samasya

**Do ranges ke liye alag ginti wala sabse chhota code dono gintiyon ke saath batao, ya -1.**

```text
Input             Output
8 5               -1
5 2 9 2 5 9 9 4   2 2 0
1 3 4 6           9 0 1
1 4 5 8           -1
1 2 1 3           4 0 1
2 2 4 4
6 7 7 8
```

Files 1 se 2 me codes 5 aur 2 hain, aur files 1 se 3 me ek 9 bhi hai, to jawab 9 hai, gintiyan 0 aur 1.

## Samasya samjho

- Batch ek multiset hai: kram se farq nahi padta.
- Dono batches ka size alag ho sakta hai.
- Jo code batch me nahi, uski ginti wahan 0 hai.

> **Note:** Do aadhon ki barabar ginti ka matlab barabar samaan nahi, aur codes ka seedha sum bhi ittefaq se mil sakta hai.

## Hal tak pahuncho

### Example 1: barabar sum wala jaal

Codes 1 6 ko codes 3 4 se milao. Dono me do files hain aur sum 7. Random weights me maano 1 ko 80 aur 6 ko 15, aur 3 ko 42 aur 4 ko 99 mile, to sums 95 aur 141 hain, aur walk ko farq dikh jaata hai.

**Kyun ye example?** Isse pata chalta hai ki weights random hone chahiye, codes nahi.

### Brute force

Har tulna me dono batches gino. 40000 files par 15000 tulnaon me ye ek billion se zyada files dekhna hai.

### Optimal

Alag codes ko sort karo aur har prefix ka segment tree version rakho. Har node files ki ginti aur unke codes ke random weights ka sum rakhta hai. Range do versions ka farq hai, to dono values ghata sakte hain. Alag groups ke weight sum bahut chhote chance ko chhodkar alag hote hain. Agar roots barabar hain to -1 print karo. Warna chaaron versions neeche chalao: left aadhe alag hon to left, warna farq right me hi hoga. Leaf sabse chhota code hai, aur uski gintiyan wahin hain.

## Code likho

Input padho, `firstDifference` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-batches-smallest-differing-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf ye milana ki har aadhe me kitni files hain.

**Har value ka random weight multiset ko ek number bana deta hai jo ginti ki tarah ghatta hai.**
