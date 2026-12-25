## Samasya

**Mixed type ke coaches ki list aise kaise copy karein ki dono list alag jiyein?**

```text
Input   Output
6       yes
1 C 2   yes
2 1 1   1 2 1600
3       1 1 300
2 1 1
4
5
```

2 seats wale chair coach mein plan copy hote waqt 1 booked hai. 1 aur book karne se asli coach bhar jaata hai: `600 + 1000`. Plan abhi bhi 300 hi kamata hai.

## Samasya samjho

- Vector base pointers rakhta hai, isliye copy ko har object se uske type ki copy maangni hogi.
- `unique_ptr` khud copy nahi hota, sirf move hota hai.

> **Note:** plan par booking se asli train bhi kabhi nahi badalni chahiye.

## Hal tak pahuncho

### Example 1: peeche reh jaane wala plan

3 seats ka sleeper jodo aur 2 book karo. Train copy karo: clone naya `Sleeper` hai jismein 2 booked hain. Asli par 1 aur book karo: 3 seats aur 1500. Plan mein abhi 2 seats aur 1000.

**Kyun ye example?** copy ke baad dono objects kuch bhi share nahi karte.

### Brute force

Usi type ka khaali coach banao aur uski seats ek ek karke dobara book karo. Numbers sahi aate hain, par lakh seats wale 150 coach aur dheron copies mein ye arbon calls hain.

### Optimal

Object ko khud apni copy banane do. `clone` virtual hai, to call us class mein jaati hai jo coach sach mein hai, jahan `make_unique<Sleeper>(*this)` built-in copy constructor se booking bhi copy karta hai. `copyRake` ek loop hai.

## Code likho

Ek `Coach` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `clone` mein `make_unique<Chair>(cap)` return karna, jisse khaali coach milta hai.

**Base pointer se copy karni ho to object se kaho ki khud clone kare.**
