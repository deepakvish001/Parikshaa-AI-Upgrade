## Samasya

**Aisa board kaise rakhein jahan price badalne par line wahi rahe, par renew se neeche chali jaaye?**

```text
Input          Output
5              tea=10 gur=40 soap=25
post tea 10    40
post gur 40
post soap 25
top 3
price gur
```

Tea, gur aur soap isi order mein post hue, isliye `top 3` unhe aise hi dikhata hai.

## Samasya samjho

- Line item ki hai; doosra `post` sirf naya price hai.
- Record se item na kabhi hatta hai na khisakta hai.
- `drop` ke baad `post` neeche nayi line hai.

> **Note:** dono orders alag hain, isliye do structures chahiye.

## Hal tak pahuncho

### Example 1: price badalna aur renew

Rice 5 post karo, phir dal 8, phir rice 6. Map ab bhi rice=6, dal=8 hai, kyunki rice pehle se key tha. Ab `renew rice`: `remove` rice ko nikal kar 6 deta hai, aur `put` use nayi key ki tarah jodta hai, to board dal=8, rice=6 ho jaata hai. Kabhi post hue items ka set ab bhi rice, dal hai.

**Kyun ye example?** isse wahi ek case dikhta hai jahan `put` key ko khiskata hai: jab key pehle hata di gayi ho.

### Brute force

Lines ko `ArrayList` mein rakho aur har command mein item dhoondho. `30000` lines aur `30000` commands par lagbhag `10^9` comparisons, bahut dheere.

### Optimal

`LinkedHashMap` ek `HashMap` hai jiski entries keys daalne ke order mein judi bhi hoti hain. Isliye dhoondhna, badalna aur hatana constant time hai, aur `entrySet()` par chalna upar wali line se shuru hota hai; `k` ke baad ruk jao. Maujood key par `put` sirf value badalta hai. `renew` ke liye `remove` aur phir `put`. `LinkedHashSet` record ko isi tarah rakhta hai, aur jo item pehle se hai use `add` karne par kuch nahi hota.

## Code likho

Ek `PriceBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `renew` ko `board.put(item, board.get(item))` likhna, jo kuch nahi khiskata.

**Linked map mein dobara put se jagah wahi rehti hai; remove aur put se nayi milti hai.**
