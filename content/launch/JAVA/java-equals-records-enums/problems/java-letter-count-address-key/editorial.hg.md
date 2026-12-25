## Samasya

**Kaunsi key class se `HashMap` har darwaze ki chitthiyan ginega jab har request naya object laati hai?**

```text
Input   Output
5       1
1 5 9   2
1 5 9   0
2 9 5   2
3 5 9   0
2 5 9   0
```

Pehli do requests darwaze (5, 9) ke liye 1 aur 2 deti hain. Darwaza (9, 5) alag hai aur 0 print hota hai. Postman 2 le jaata hai, agla sawaal 0 deta hai, aur koi darwaza nahi bachta.

## Samasya samjho

- Darwaza do numbers ki jodi hai, usi order mein.
- `remove` aur `getOrDefault` bhi `equals` aur `hashCode` par tike hain.

> **Note:** do alag darwazon ka hash code same ho sakta hai, aur ye allowed hai.

## Hal tak pahuncho

### Example 1: ek hash code wale do darwaze

Darwaze (1, 32) aur (2, 1) lo. `31 * area + house` se dono ka 63 aata hai. (1, 32) ki chitthi aati hai, phir tum (2, 1) ke baare mein poochte ho. Map 63 wale dabbe mein jaata hai, wahan (1, 32) milta hai, `equals` call karta hai, false aata hai, aur jawab 0 hota hai. Phir (2, 1) ki chitthi usi dabbe mein doosri key banati hai.

**Kyun ye example?** isse dikhta hai ki hash code sirf talaash chhoti karta hai aur `equals` ko asli fields compare karne hote hain.

### Brute force

Darwaze ek list mein rakho aur har request par dhoondho. 20000 alag darwazon par ye lagbhag 200 million checks hain.

### Optimal

Dono numbers ko `final` fields rakho. `equals` mein type check karo aur area ko area se, house ko house se compare karo. `hashCode` mein dono ko milao, jaise `31 * area + house` ya `Objects.hash(area, house)`; yahan overflow se nuksaan nahi, kyunki Java value ko ghuma deta hai aur barabar darwazon ka code phir bhi barabar rehta hai. Fields `final` hain, isliye map mein padi key kabhi badalti nahi.

## Code likho

Ek `Address` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `equals` ke andar hash code compare karna. Chhota dikhta hai, par same code wale do darwazon ki chitthiyan ek dher ban jaati hain.

**Alag keys ke hash code mil sakte hain; `equals` nahi milna chahiye.**
