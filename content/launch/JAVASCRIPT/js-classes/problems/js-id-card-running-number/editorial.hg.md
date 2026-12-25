## Samasya

**Kaunsi class aise card number deti hai jo repeat nahi hote aur jaanti hai kitne cards zinda hain?**

```text
Input        Output
6            501
make asha    502
make om      ok
cancel 501   503
make tara    none
find 501     3 2
count
```

Asha aur Om ko 501 aur 502 milte hain. 501 cancel hone ke baad bhi Tara ko 503 milta hai, kyunki number is par nirbhar hai ki kitne cards bane. Isliye `count` 3 aur 2 dikhata hai.

## Samasya samjho

- `made` sirf badhta hai; `active` upar neeche hota hai.
- `made`, `active` aur `find` class par poochhe jaate hain, card par kabhi nahi.

> **Note:** do baar cancel karne par doosri baar kuch nahi badalna chahiye.

## Hal tak pahuncho

### Example 1: cancel number wapas nahi aata

ravi ka ek card banao: number 501, made 1, active 1. Cancel karo: active 0. meena ka card banao: number 501 jod `made`, yani 502. Ab `find(501)` `null` deta hai aur `find(502)` meena ka card.

**Kyun ye example?** zinda cards ka counter 501 dobara de deta.

### Brute force

Har card array mein daalo aur active ginne aur number dhoondhne ke liye loop chalao. Sahi hai, par har sawaal par poori list chalni padti hai.

### Optimal

Teen static members rakho: `made`, `active` aur number se live card ka private `Map`. Constructor number ke liye `made` padhta hai aur phir dono gintiyan badhata hai. `cancel` map se delete karta hai; `delete` batata hai ki kuch tha ya nahi, isliye doosra cancel wahin ruk jaata hai. `find` ek hi look-up hai.

## Code likho

Ek `IdCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: agla number active cards ki ginti se nikalna.

**Jo saare objects share karein wo class ka hai, use `static` banao.**
