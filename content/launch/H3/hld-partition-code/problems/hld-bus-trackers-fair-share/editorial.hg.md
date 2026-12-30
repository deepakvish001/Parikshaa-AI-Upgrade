## Samasya

**Har bus ko circle par us pehle server par rakho jo cap se neeche hai, aur buses aur servers ke aane jaane par cap aur ginti sahi rakho.**

```text
Input         Output
16            r3 hans
101 1 50      r28 mor
up mor        r33 hans
up hans       r34 mor
up titar      r15 titar
connect r3    r17 titar
connect r28   r33 -> mor
connect r33   moved 1
connect r34   r14 titar
connect r15   r8 hans
close r3      r33 mor
connect r17
down hans
up hans
connect r14
connect r8
connect r33
```

`r3`, `r28`, `r33` aur `r34` sab `hans` se theek pehle hain. Cap na hota to chaaron `hans` ko milti; 50 percent extra par use do milti hain aur baaki do `mor` ko.

## Samasya samjho

- Cap bheed ke saath chalta hai: har bus par badhta hai, aur buses ke jaane ya server ke aane par ghatta hai.
- Cap neeche aaye to rakhi hui buses nahi hilti. Unhe hilana achche connections todna hota.
- Failure mushkil pal hai: kai buses ek saath jagah dhoondhti hain, aur cap ek padosi ko sab lene se rokta hai.

> **Note:** Jagah hamesha hoti hai. Nayi bus se pehle servers ke paas kul `K - 1` buses hain, aur `N` guna cap kam se kam `K` hai.

## Hal tak pahuncho

### Example 1: server marne par cap

`extra` 0 lo, teen servers, har ek par 2 buses. Ek mar jaata hai. Uski do buses nikaali: 4 bachi. Pehli ke liye `K` 5 aur `N` 2 hai, isliye cap 3; doosri ke liye `K` 6 aur cap 3. Dono servers par ant me 3 hain.

**Kyun ye example?** Cap har bus ke liye naye sire se nikalta hai, un servers se jo bache hain.

### Brute force

Har milne wale server ke liye rakhi hui buses ki list padh kar load gino. 2000 buses aur 20 servers par ek bus ke liye 40000 tak kadam.

### Optimal

Har server ki ginti aur bus se server ka dict rakho; jagah milne ka kram bhi wahi rakhta hai. Sorted points me binary search se chalne ki shuruaat dhoondho, phir aage badho jab tak server ki ginti cap tak pahunchi hui ho. `down` pehle points aur uski saari buses nikaalta hai, phir har ek ke liye `connect` call karta hai.

## Code likho

Ek `Balancer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log p + p) at worst per bus, for p points hai aur extra space O(K + p) hai.

Aam galti: Nayi bus ko `K` me na ginna. Tab sabse pehli bus ka cap 0 hota hai aur use koi server nahi milta, aur baad ke caps ek bus der se badhte hain.

**Hashing batata hai ki key kahan jaana chahegi; cap batata hai ki ek server kitna uthaaye.**
