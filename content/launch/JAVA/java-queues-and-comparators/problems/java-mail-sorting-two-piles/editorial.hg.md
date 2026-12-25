## Samasya

**Kaunsa collection aisa dher deta hai jisme sabse nayi chitthi pehle nikle?**

```text
Input          Output
4              meera
push 1 meera   meera
move 1         -
show 2         0 1
pop 1
```

Akeli chitthi table 2 par chali jaati hai. Phir table 2 use dikhata hai, table 1 khaali hai, aur sizes 0 aur 1 hain.

## Samasya samjho

- Dher ka saara kaam ek hi sire par hota hai, yaani top par.
- `moveTo` do dheron ko chhoota hai, aur har object ki apni chitthiyan honi chahiye.

> **Note:** khaali dher `-` jawab deta hai aur khaali hi rehta hai.

## Hal tak pahuncho

### Example 1: poora dher shift karna

Table 1 par pehle `a` aur phir `b` aata hai, to `b` upar hai. Pehla move `b` utha kar table 2 par rakhta hai. Doosra move `a` utha kar `b` ke upar rakhta hai. Ab table 2 upar se neeche `a b` hai.

**Kyun ye example?** ek ek karke move karne se order ulta ho jaata hai, jisse dikhta hai ki sirf top ko chhua jaata hai.

### Brute force

Ek `ArrayList` rakho aur index 0 ko top maano. Jawab sahi aate hain, par har `add(0, x)` aur `remove(0)` baaki saari chitthiyan khiskata hai, to lamba dher har command ko mehenga karta jaata hai.

### Optimal

`ArrayDeque` Java ka aam stack hai. `push` head par add karta hai, `pop` head se hatata hai aur `peek` use padhta hai, sab constant time mein. Deque par iterate head se shuru hota hai, to elements ko jodne se seedha top se bottom milta hai. Field `static` nahi hai, isliye har table ka apna deque hai. `moveTo` pehle khaali dher check karta hai, phir pop karke `other` par push karta hai.

## Code likho

Ek `MailPile` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) plus the letters shown hai aur extra space O(n) hai.

Aam galti: khaali dher par `poll` karke mila hua `null` push kar dena; `ArrayDeque` `NullPointerException` deta hai.

**Sirf ek sira: push, pop aur peek ArrayDeque ko stack banate hain.**
