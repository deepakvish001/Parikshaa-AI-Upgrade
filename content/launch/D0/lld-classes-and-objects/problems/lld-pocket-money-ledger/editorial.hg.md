## Samasya

**Balance aur uski kahaani ko saath rakho, caller se surakshit.**

```text
Input                Output
6                    refused
open b1 asha         ok
earn b1 50 gift      30
spend b1 80 kite     +50 gift 50, -20 sweets 30
spend b1 20 sweets
balance b1
history b1
```

Kite bahut mehnga hai aur koi line nahi chhodta. Gift aur sweets do lines chhodte hain, jinke ant mein 50 aur 30 hai.

## Samasya samjho

- Balance aur lines hamesha saath badalte hain, ek bina doosre ke kabhi nahi.
- `sendTo` yahan ek `spend` hai aur wahan ek `earn`. Pehla mana hua to doosra hota hi nahi.
- Do notebooks andar se ek jaisi ho sakti hain aur phir bhi do cheezein hain.

> **Note:** Equal matlab content ek jaisa; identical matlab wahi ek object.

## Hal tak pahuncho

### Example 1: bhai aur behen, dono ki apni gullak

Ravi ke paas 40 hai aur wo Meena ko 15 bhejta hai, jiske paas 5 hai. Uski line `-15 to_meena 25` hai, Meena ki `+15 from_ravi 20`. Dono ke paas milakar 45 the aur ab bhi 45 hain.

**Kyun ye example?** Har ledger apni line khud likhta hai; koi doosre ke fields nahi chhoota.

### Brute force

Balance aur list khule chhod do aur program ko badalne do. Code chhota hai, par ab koi bhi jagah ek ko badal kar doosra bhool sakti hai, aur jise list mili wo use khaali kar sakta hai.

### Optimal

Paisa sirf `earn` aur `spend` se hilta hai, aur dono ek hi kadam mein balance badalte aur line likhte hain. `sendTo` inhi do se bana hai aur pehle poochta hai ki `other` wahi object to nahi. `history()` list ki copy deta hai, isliye caller uske saath jo chaahe kare. Class koi equality nahi likhti, isliye map har ledger ko alag rakhta hai, usme kuch bhi likha ho.

```text
   the program ----------> Ledger  <----+
   id -> ledger      0..*  - owner      | sendTo(other)
   ledger -> label         - balance    |
                           - lines  ----+
                           + earn(amount, note)
                           + spend(amount, note)    -> true / false
                           + sendTo(other, amount)  -> true / false
                           + balance()
                           + history()              -> a copy of lines
```

## Code likho

Ek `Ledger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a change, O(h) for a history of h lines hai aur extra space O(h) hai.

Aam galti: Apni list hi return kar dena. Pehla jawab sahi hota hai, aur nuksaan doosre mein dikhta hai, apni wajah se bahut door.

**Jo rakhte ho uski copy do, aur jab objects cheezein hon, values nahi, to unhe identity se milao.**
