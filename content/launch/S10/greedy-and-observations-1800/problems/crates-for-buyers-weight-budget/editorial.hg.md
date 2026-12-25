## Samasya

**Har buyer ka ek kam se kam weight aur zyada se zyada daam hai; zyada se zyada buyers ko crate do.**

```text
Input   Output
3 3     3
10 8
10 3
6 5
9 9
5 4
2 5
```

Weight me sabse sakht buyer pehle 8 rupaye wala crate leta hai, aur baaki do ko 3 aur 5 rupaye wale milte hain.

## Samasya samjho

- Buyer do cheezein dekhta hai: weight aur daam.
- Zyada bhaari kabhi dikkat nahi, aur zyada sasta kabhi dikkat nahi.
- Jodiyaan trader chunta hai taaki sabse zyada buyers serve hon.

> **Note:** Mushkil ye hai ki do limits ek saath hain. Sorting unme se ek ko pakka kar deti hai.

## Hal tak pahuncho

### Example 1: sabse mehenga kyun

9 kg ke do crates lo, daam 2 aur 8, aur do buyers jinhe 5 kg chahiye, 9 aur 3 rupaye ke saath. Pehla sasta crate le to doosre ko kuch nahi milta. Pehla 8 wala le to dono serve hote hain.

**Kyun ye example?** Isse dikhta hai ki saste crates bachana zaroori hai.

### Brute force

Har buyer ke liye har crate ya kuch nahi aazmao. Choices buyer-dar-buyer guna hoti hain, to sirf thode buyers check ho sakte hain.

### Optimal

Buyers ko badi need se chhoti tak lo. Abhi wale buyer ke liye kaafi bhaari crate baad ke sab ke liye bhi kaafi bhaari hai, to aise crates store me ek baar daalo aur weight ki wajah se kabhi mat hatao. Ab sirf daam maayne rakhta hai. Buyer ko wo sabse mehenga crate do jo wo le sake: baad ka jo buyer sasta crate le sakta hai uske liye use bacha rehna behtar hai, aur adla-badli se koi jodi nahi ghatti. Kuch na le sake to chhod do. Multiset, ya sorted daamon par count tree, ye `O(log n)` me karta hai.

## Code likho

Input padho, `maxServed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crates-for-buyers-weight-budge-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: sabse sasta crate dena, ya aasaan buyers ko pehle serve karna.

**Do limits ho to ek par sort karo taaki wo maayne na rakhe, phir doosri par greedy karo.**
