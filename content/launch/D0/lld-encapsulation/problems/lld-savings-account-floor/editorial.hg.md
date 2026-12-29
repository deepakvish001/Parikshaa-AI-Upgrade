## Samasya

**Account ki poori zindagi mein ek niyam sach rakho: balance floor se neeche kabhi nahi.**

```text
Input               Output
6                   400
open asha 500 100   no
available asha      yes
withdraw asha 401   100
withdraw asha 400   0
balance asha
available asha
```

500 mein se 400 floor 100 ke upar hain. 401 ki call bina kuch badle mana hoti hai, isliye 400 phir bhi nikalte hain aur theek 100 bachte hain.

## Samasya samjho

- Niyam do numbers ko jodta hai, isliye do taraf se toot sakta hai: paise nikaalne se, ya floor upar karne se.
- Jo call mana ho, wo account ko waisa hi chhode jaisa wo tha.
- Har account ka apna floor hai; unke beech kuch saajha nahi.

> **Note:** Jo niyam har call se pehle aur baad mein sach rahe, use invariant kehte hain.

## Hal tak pahuncho

### Example 1: hostel mess ka deposit

Account 90 aur floor 30 se khulta hai, to 60 available hain. Floor 70 hota hai: chalega, kyunki 70, 90 se upar nahi, aur ab 20 available hain. 25 nikaalna mana hai. 20 nikaalne par 70 bachte hain, theek floor par.

**Kyun ye example?** Isme ek hi niyam ke dono darwaze dikhte hain.

### Brute force

`balance` sabke liye khula chhodo aur jahan paise nikalte hain wahan jaanch likho. Har nayi screen ya report ko wo dobara likhni hogi. Jo pehli jagah bhoolegi, wo account ko floor se neeche chhod degi, aur koi nahi bata payega kisne kiya.

### Optimal

Dono number object ke andar rakho, jahan sirf uske apne methods pahunchte hain. Kuch badalne wale methods teen hain, isliye jaanch ki jagah bhi teen. Har ek pehle niyam dekhta hai, tootne wala ho to `false` deta hai, aur tabhi ek number badalta hai. `available()` un do numbers se nikalta hai, isliye kabhi purana nahi padta, aur `withdraw` wahi hisaab dohrane ke bajay use istemal karta hai.

```text
  the program             SavingsAccount
  many accounts  ----->   - balance   (hidden)
                          - floor     (hidden)
                          -----------------------------
                          deposit, withdraw, setFloor
                          balance, available
                          always: 0 <= floor <= balance
```

## Code likho

Ek `SavingsAccount` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for an account hai.

Aam galti: Sirf `withdraw` mein jaanch karna. Tab `setFloor` floor ko balance se upar le ja sakta hai, aur `available()` negative ho jaata hai. Negative amount doosra khula darwaza hai: usse `withdraw` paise jod deta hai.

**Jis object ke paas data hai, uska niyam bhi usi ke paas rakho.**
