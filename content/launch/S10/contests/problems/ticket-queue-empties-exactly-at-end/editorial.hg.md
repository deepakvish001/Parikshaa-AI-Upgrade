## Samasya

**Events ke wo kram gino jinme queue pehli baar event `n` ke baad khaali ho, kisi bhi `M` se modulo.**

```text
Input   Output
1 100   2
5 2 2
```

`s = 2, k = 2, n = 5` par ek batch hai. Use doosre close se pehle aana hai, yaani position 1 ya 2.

## Samasya samjho

- `b` closes aur `a` batches me `a + b = n` aur `b = s + k·a`.
- To `a = (n - s) / (k + 1)`; ye poora number na ho to jawab 0.
- Aakhri event hamesha close hai.

> **Note:** Formula me modulo `M` par divide nahi karna chahiye.

## Hal tak pahuncho

### Example 1: ek chhoti shift

`s = 1, k = 1, n = 5` lo: 2 batches, 3 closes. `C(4,2) - 1·C(4,1) = 6 - 4 = 2`: logs `BBCCC` aur `BCBCC`.

**Kyun ye example?** Ghatana theek wahi logs hatata hai jo pehle khaali ho gaye the.

### Brute force

Events aur queue lengths ki table me karib `n^2` steps lagte hain, million events ke liye bahut slow.

### Optimal

Log ko 0 se ulta padho: step 1 upar ya `k` neeche, end `s` par, aur 0 se upar rehna hai. Kisi bhi arrangement ke saare `n` rotations me theek `s` ye shart maante hain (cycle lemma). To ginti `(s/n)·C(n,a)` hai. `s = n - (k+1)·a` hone se ye `C(n-1,a) - k·C(n-1,a-1)` ke barabar hai, bina divide kiye. Kisi bhi `M` ke liye binomial me har prime `p` ki power Legendre sums ka fark hai; in prime powers ko modulo `M` guna karo. Sieve ek baar sabse bade `n` tak.

## Code likho

Input padho, `countLogs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-queue-empties-exactly-a-run]]

Time complexity O(N log log N + q · π(N)) hai aur extra space O(N) hai.

Aam galti: aise number se modulo factorial invert karna jo prime nahi.

**`n` se division ko binomials ke fark me badlo, phir prime dar prime kaam karo.**
