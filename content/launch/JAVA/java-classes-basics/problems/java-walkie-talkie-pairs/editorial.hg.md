## Samasya

**Partnership ko dono taraf se sahi kaise rakhein?**

```text
Input   Output
3 4     2 1
1 1 2   2 1
3 1     3 2
1 2 3   silent
3 1     0 3 2
        0 1 0
```

1 aur 2 pair banne ke baad 1 bolta hai aur 2 sunta hai. Jab 2, 3 ke saath pair banata hai, to 1 ko azaad karna zaroori hai, isliye 1 ke agle message ko sunne wala koi nahi. Aakhri lines mein person 1 ke liye 0 hai.

## Samasya samjho

- Partner field usi class ke doosre object ka reference hai.
- `pair` ki ek call chaar logon ko badal sakti hai.
- Partner badalne par sune hue messages us insaan ke paas rehte hain.

> **Note:** khud se pair karne par kuch nahi badalta, abhi wala partner bhi nahi.

## Hal tak pahuncho

### Example 1: chaar log, do pairs

Maano A, B ke saath hai aur C, D ke saath. Ab B, C ke saath pair banata hai. Agar sirf `B.partner` aur `C.partner` likhe jaayein, to A abhi bhi B ko aur D abhi bhi C ko point karta hai, isliye A ke message kisi aise tak jaate hain jo kisi aur se baat kar raha hai. Pehle B aur C par `leave` call karne se A aur D `null` ho jaate hain; phir dono naye links safe hain.

**Kyun ye example?** rule jin chaaron fields ko chhoota hai wo sab isme aate hain.

### Brute force

Objects ke bahar pairs ki list rakho aur naya pair jodne se pehle dono logon wale saare pairs hatao. Sahi hai, par har baar list dhoondhni padti hai.

### Optimal

`leave` pehle `partner.partner = null` aur phir `partner = null` karta hai. `pair` `other == this` par turant return karta hai, `leave()` aur `other.leave()` call karta hai, phir dono links likhta hai. Method apni hi class ke doosre object ka private field likh sakta hai. `speak` partner ka counter badhata hai. Har call constant time ki hai.

## Code likho

Ek `Actor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: sirf do naye links likhna aur peeche chhoot gaye logon ko bhool jaana.

**Do taraf wala link dono siron par badalta hai, warna toota hua hai.**
