## Samasya

**Merges ke saath har club ka paisa rakho aur har kharch ka nateeja print karo.**

```text
Input     Output
3 5       80
2 1 100   -1
2 2 50
1 1 2
3 2 70
3 1 100
```

Donations se student 1 ke paas 100 aur student 2 ke paas 50 aate hain. Merge se 150 ka ek gullak banta hai. 70 ke kharch ke baad 80 bachta hai. 100 ka kharch nahi ho sakta, to jawab -1 hai.

## Samasya samjho

- Donation ya kharch x ke poore club ka hota hai.
- Merge dono gullak sirf ek baar jodta hai.
- Refuse hua kharch kuch nahi badalta.

> **Note:** 1000000000 rupees tak ke bahut donations se gullak ko 64-bit integer chahiye.

## Hal tak pahuncho

### Example 1: teen members, ek gullak

Students 4, 5 aur 6 ko 10, 20 aur 30 rupees milte hain. 4 aur 5 merge karo, gullak 30 ka. 5 aur 6 merge karo, to 60. Ab student 4 45 kharch karta hai aur gullak me 15 bachta hai, jabki student 4 ko sirf 10 mile the.

**Kyun ye example?** Kharch karne wala har baar leader nahi hota, isliye pehle leader dhoondna padta hai.

### Brute force

Har student ko club label do aur paisa label ke hisaab se rakho. Merge par saare students dekh kar labels badlo, jo 100000 students par bahut slow hai.

### Optimal

Disjoint set union aur leader ke index wali paise ki ek array rakho. Har entry par pehle student ka leader dhoondo. Do alag leaders ka merge ek ko doosre ke neeche lagata hai aur uska paisa jodta hai. Donation leader ke gullak me judta hai. Kharch gullak se milaya jaata hai, phir ghata kar bacha print karo ya -1.

## Code likho

Input padho, `fundLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:club-festival-fund-ledger-run]]

Time complexity O(n + q · α(n)) hai aur extra space O(n) hai.

Aam galti: students pehle se ek club me hon tab bhi gullak dobara jod dena.

**Group ke totals uske leader par rehte hain.**
