## Samasya

**Har kholi gayi file kahan thi ye batao, aur desk aur almari ko unki jagah ke andar rakho.**

```text
Input         Output
2 1 6         0 0 0 2 2 2
7 8 9 7 8 9
```

7, 8 aur 9 record room se aati hain, aur 7 almari jaati hai. 7 dobara kholne par 2 aata hai aur 8 neeche jaati hai. Ab 8 almari me hai, to uska jawab bhi 2 hai, aur uske baad 9 ka bhi.

## Samasya samjho

- Jawab file ke khiskane se pehle wali jagah batata hai.
- Desk se almari me girta hai, aur almari se record room me.
- Almari wali file desk ke kisi ko neeche bhejne se pehle almari chhodti hai.

> **Note:** Desk wali file kholne par aur kuch nahi hilta.

## Hal tak pahuncho

### Example 1: do jagah ke beech adla badli

Dono me ek jagah lo, 3 phir 4 kholo. File 3 almari jaati hai. 3 dobara kholo: jawab 2, wo desk par aati hai aur 4 almari jaati hai.

**Kyun ye example?** Isse dikhta hai ki desk ke neeche bhejne se pehle almari ki jagah khaali hoti hai.

### Brute force

Do lists rakho aur har opening par dhoondho. Dono me 25000 jagah ho to ye arab se zyada steps hain.

### Optimal

Desk aur almari ke liye ek ek ordered map rakho. File jis map me ho wahan se hatao aur desk ke naye sire par jodo. Desk bada ho to uska sabse purana almari ke naye sire par le jao. Almari badi ho to uska sabse purana hatao.

## Code likho

Ek `FileDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-desk-and-cupboard-fil-run]]

Time complexity O(q) hai aur extra space O(d + c) hai.

Aam galti: almari se file hatana bhoolna, ya desk par maujood file ko taaza na karna.

**Do level bas do ordered maps hain, ek doosre ko bharta hai.**
