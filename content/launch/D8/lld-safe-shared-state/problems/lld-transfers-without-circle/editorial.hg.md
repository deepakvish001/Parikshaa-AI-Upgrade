## Samasya

**Kai threads se accounts ke beech paise bhejo, sab ya kuch nahi, aur kabhi atko mat.**

```text
Input                    Output
8                        yes
open 7 100               yes
open 3 20                0
open 5 0                 110
move 7 3 30              120
settle 2 7 5 70 5 3 60
show 7
show 3
total
```

Settlement wahi 70 istemal kar sakta hai jo uska apna pehla move account 5 mein laata hai. Paise sirf jagah badalte hain, isliye total 120 rehta hai.

## Samasya samjho

- Ek call ko kai lock chahiye ho sakte hain, aur sab ek hi waqt.
- Mana hui call balances aur locks ko waisa hi chhode jaise the.
- `total` sirf padhta hai, par use bhi saare accounts ek hi pal mein chahiye.

> **Note:** Deadlock ke liye chakkar chahiye: har thread kuch pakde hai aur agle ka wait karta hai.

## Hal tak pahuncho

### Example 1: teen dost aur ek kram

Accounts 2, 5 aur 8. Threads ko 2 aur 5, 5 aur 8, 8 aur 2 chahiye. Teesra 2 se shuru karta hai, 8 se nahi. Isliye jo thread 8 pakde hai use aur kuch nahi chahiye, wo khatam hota hai aur agle ko chhod deta hai.

**Kyun ye example?** Jiske paas sabse bada number hai wo kabhi wait nahi karta, isliye koi na koi hamesha aage badh sakta hai.

### Brute force

Desk ka ek lock. Sahi aur simple hai, par hazaar alag accounts ke hazaar transfer ek hi line mein khade rehte hain.

### Optimal

Ek private method, `lockAll`, hi akeli jagah ho jahan lock liye jaate hain. Wo accounts ko number se `TreeMap` mein rakhta hai, jo unhe sort karta hai aur repeat hata deta hai. `settle` balances ke apne map par kaam karta hai, tabhi likhta hai jab har move ho sakta tha, aur `finally` mein unlock karta hai. `transfer` ek move wala settlement hai. Ye shape kram ka niyam ek jagah rakhti hai, isliye baad ka koi method use galti se tod nahi sakta.

```text
  TransferDesk                              «interface»
  transfer(from, to, amount) --+            Account
  settle(moves) <--------------+   0..*     number()
  total(accounts)  -----------------------> lock(), unlock()
       |                locks by number     balance(), setBalance()
       | reads 0..*                               ^
       v                                          | from, to
     Move  ---------------------------------------+
     amount
```

## Code likho

Ek `TransferDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) for a call hai aur extra space O(m) hai.

Aam galti: Pehle `from` aur phir `to` ko lock karna. Ek thread wale har test mein chalta hai, aur us din hamesha ke liye ruk jaata hai jab do log ek hi pal mein ek doosre ko paise bhejte hain.

**Kai lock chahiye hon to unhe ek kram do aur unhe lene ki ek hi jagah.**
