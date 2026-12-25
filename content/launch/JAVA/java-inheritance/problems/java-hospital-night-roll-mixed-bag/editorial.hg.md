## Samasya

**Kaunsi class mixed list ki har cheez ko points deti hai aur unka total rakhti hai?**

```text
Input   Output
3 4     16
S 2 1   20
D 0 4   0
Z       36
p 1
p 2
p 3
t
```

Place 1 ek `SeniorNurse` hai, 2 nights aur 1 junior: 6 aur 10. Place 2 ek doctor hai jo on call nahi: 5 guna 4. Place 3 `null` hai. Total 36 hai.

## Samasya samjho

- List `Object[]` hai, to test kiye bina kisi place ke baare mein kuch pata nahi.
- `null` aur "koi aur object" table ki do alag rows hain.

> **Note:** `SeniorNurse` `instanceof Nurse` bhi pass karta hai.

## Hal tak pahuncho

### Example 1: off-call doctor

`onCall` false aur 3 surgeries wala `Doctor` lo. Test `o instanceof Doctor d && d.onCall` doosre hisse ki wajah se false hai. Agla test, seedha `Doctor d`, true hai aur 15 deta hai. Wo line na ho to doctor neeche "koi aur object" tak phisal jaata aur 1 paata.

**Kyun ye example?** type test pass hone par bhi guard fail ho sakta hai, aur object ko apna jawab phir bhi chahiye.

### Brute force

Har `t` par sab places par `points` call karo. 30000 places aur 60000 tak totals par ye ek arab se zyada type tests hain.

### Optimal

`points` ko pattern tests ki seedhi ki tarah likho, narrow types pehle: `SeniorNurse` ko `Nurse` se pehle, on-call doctor ko seedhe doctor se pehle, aur `null` sabse upar. Chalta sum rakho. `replace` par naye points jodo aur purane ghatao.

## Code likho

Ek `Ledger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: parent class pehle test karna, jisse child wali row us object tak kabhi nahi pahunchti.

**Sabse narrow test pehle, aur har fail guard ko bhi thikana chahiye.**
