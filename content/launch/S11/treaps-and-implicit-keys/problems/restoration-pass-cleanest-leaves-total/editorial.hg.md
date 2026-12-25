## Samasya

**"x ya usse badi har value se x ghatao" aur insert ke beech multiset sambhalo, aur k sabse chhoti values ka sum batao.**

```text
Input        Output
5 9          15
7 3 12 5 9   5
3 3          6
1 5          4
3 3          10
2 1
3 4
1 3
3 5
2 2
3 7
```

Pehla pass 3 wale patte ko chhodta hai aur baaki ko saaf karta hai, jisse sabse saaf patte badal jaate hain.

## Samasya samjho

- Sirf daag ki ginti matter karti hai, patton ka order nahi.
- Pass kisi patte ko un patton se neeche la sakta hai jinse wo upar tha.
- `k` sabse saaf matlab k sabse chhoti values.

> **Note:** Total 4 · 10^10 tak ja sakta hai, to 64-bit lo.

## Hal tak pahuncho

### Example 1: ek pass

2 4 5 9 lo aur 4 ka pass chalao. 2 waisa hi rehta hai. 4, 5 aur 9 wale 0, 1 aur 5 ban jaate hain. Ab 0 aur 1, 2 se neeche hain, par 5 upar hi hai. To sirf 4 aur 5 ko, jo 8 se kam hain, hilana pada.

**Kyun ye example?** Ye dikhata hai ki kaunse patte bina chhede patton ke paar kood sakte hain.

### Brute force

Patta-patta ghatao aur har sawaal par sort karo, limits par 10^9 steps se bahut aage.

### Optimal

Daag ke order wala treap rakho, sizes, sums aur pending subtraction ke saath. Use x se kam, x se 2x - 1, aur kam se kam 2x me kaato. Aakhri do se x ghatao. Aakhri hissa ab bhi kam se kam x hai, to seedha upar merge hota hai. Beech wale patte nikaal kar low hisse me ek-ek daalo. Aisa patta v se v - x hota hai, yaani v ke aadhe se kam, to zindagi me kareeb 20 baar hi hilta hai. Sawaal sizes se neeche utar kar sums jodta hai.

## Code likho

Input padho, `restoreLeaves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:restoration-pass-cleanest-leav-run]]

Time complexity O((n + q) log n log V) hai aur extra space O(n + q) hai.

Aam galti: ghataye hisse ko waise hi wapas merge karna, jo sorted order tod deta hai.

**Haath se sirf wahi elements hilao jo aadhe hokar iski keemat chukate hain.**
