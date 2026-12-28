## Samasya

**Sarees ko sabse paas wale centre ki shelf par rakho aur sirf kuch shelves khol kar jawab do.**

```text
Input       Output
1           4 3 7
2 2 7       0.500000
0 0         5 5 3
10 0
A 7 1 0
A 3 4 0
A 5 6 0
S 2 1 5 0
R 2 1 5 0
A 3 9 0
S 2 2 5 0
```

Saree 5 question se sirf 1 door hai par doosri shelf par hai. Isliye ek khuli shelf do asli sabse paas wali mein se ek hi paati hai: 0.5.

## Samasya samjho

- Centres kabhi nahi hilte, isliye saree ki shelf sirf uske apne vector par tiki hai.
- Shelves apne centre ki distance se khulti hain, un par kya rakha hai isse nahi.
- `probe` agar `c` ke barabar ho to recall hamesha 1 hai.

> **Note:** Do centres ke beech ka question mushkil case hai. Uske padosi kai shelves par bikhre hote hain.

## Hal tak pahuncho

### Example 1: border ke paas ka question

Centres 0 aur 10, sarees 4 aur 6 par, question 4.9. Shelf 0 zyada paas hai aur us par 4 hai, jo 0.81 door hai. 6 wali saree 1.21 door hai. `k` 1 ho to jawab sahi hai, `k` 2 ho to recall 0.5 hai.

**Kyun ye example?** Isse dikhta hai ki recall `k` par bhi tika hai.

### Brute force

Har question ke liye har saree ki shelf phir se nikalo. 10,000 sarees, 100 shelves aur 2000 questions par ye namumkin sa hai.

### Optimal

Har number ko ek fixed row do jisme uska vector aur abhi ki shelf ho. Dobara add karne par wahi row likhi jaati hai, aur hatane par aisi shelf likhi jaati hai jo kabhi nahi khulti, isliye koi purani copy nahi bachti. Search khuli shelves par nishaan lagata hai aur ek array step mein unki rows chunta hai. Poori search wahi helper hai, saari shelves khuli.

## Code likho

Ek `Shelves` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c * d) an add, O(c * d + items * d) a search hai aur extra space O(items * d) hai.

Aam galti: Jaani hui number ko add karna par purani shelf se na hatana. Phir saree wahan milti hai jahan wo ab hai hi nahi.

**Tez search ke saath ek dheemi aur exact search bhi chahiye, taaki pata ho ki kya chhoot raha hai.**
