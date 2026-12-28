## Samasya

**Kachche scores ki har row ko aise shares mein badlo jinka jod 1 ho, aur sabse bade score wala grade batao.**

```text
Input       Output
2           0.665241 0.244728 0.090031 0
2 3         0.063379 0.468311 0.468311 1
2 1 0       0.268941 0.731059 1
1 3 3
1 2
1000 1001
```

Scores 2, 1, 0 ki powers 7.389, 2.718 aur 1 hain. Jod 11.107 se divide karne par 0.665, 0.245 aur 0.090 milte hain.

## Samasya samjho

- Har row apna alag dance hai, isliye sum ek row ke columns par chalta hai.
- Barabar scores ko barabar shares milte hain, aur tab sabse chhota grade number jeetta hai.
- Scores ka kram aur shares ka kram ek hi hota hai.

> **Note:** Share koi vaada nahi hai. Network galat grade ko bhi 0.99 de sakta hai; shares sirf batate hain ki wo apna bharosa kaise baant raha hai.

## Hal tak pahuncho

### Example 1: zero se door teen paas paas ke scores

Scores 2001, 2000, 2000. 2001 ghatao: 0, -1, -1. Powers 1, 0.368 aur 0.368 hain, jod 1.736. Shares 0.576, 0.212 aur 0.212 hain, aur grade 0 jeetta hai.

**Kyun ye example?** Float mein `np.exp(2001)` infinity hai, jabki shares khud bilkul aam numbers hain.

### Brute force

Har grade ke liye saare score farq ki powers jodo aur 1 ko us jod se divide karo. Ek guard ke saath ye safe hai, par har row mein `c` numbers ke `c` sums karta hai.

### Optimal

Upar aur neeche ko e ki ek hi power se divide karne par kuch nahi badalta, isliye row ke saare scores se koi bhi ek number ghata sakte ho. Row ka sabse bada score lo to saari powers 0 aur 1 ke beech hain aur ek theek 1 hai. Tab sum 1 se `c` tak hai: na kabhi 0, na infinity. `keepdims=True` se har row apna maximum aur apna sum leti hai.

## Code likho

Input padho, `scores_to_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c) hai aur extra space O(n · c) hai.

Aam galti: Overflow rokne ke liye scores ko 700 par kaat dena. Tab 710 aur 712 barabar dikhte hain, aur shares bina kisi warning ke galat aate hain.

**Softmax sirf farq dekhta hai, isliye har row ko itna khiskao ki uska top 0 ho jaye.**
