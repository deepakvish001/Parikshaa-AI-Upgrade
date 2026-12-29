## Samasya

**Har wallet wahi vaada kare jo nibha sake, taaki bonus ko kabhi inkaar na mile.**

```text
Input           Output
7               120
open asha 100   50
gift ravi 50    paid
bonus 20        0
balance asha
balance ravi
pay ravi 50
balance ravi
```

Bonus asha tak pahunchta hai, 100 se 120 ho jaata hai. ravi ke 50 wahi rehte hain, aur 50 pay karne par 0 bachta hai.

## Samasya samjho

- `Rechargeable` har us wallet ka vaada hai jo ye naam rakhta hai.
- Program us par bharosa karta hai: wo vaada dekhta hai, class nahi.
- Gift wallet `Wallet` ka vaada poora nibhata hai.

> **Note:** Isi ko Liskov substitution kehte hain: jahan parent chahiye, wahan child bhi chalna chahiye.

## Hal tak pahuncho

### Example 1: ek chhota stall

Rechargeable wallet mein 8 hain aur gift wallet mein 6. 5 ke bonus ke baad 13 aur 6 hain. 7 ka payment pehle par chalta hai aur doosre par refuse hota hai, jisme ab bhi 6 hain.

**Kyun ye example?** Ek bonus aur ek payment dono vaade dikha dete hain, jo common hai wo bhi aur jo nahi hai wo bhi.

### Brute force

Purana child rehne do aur har recharge se pehle `GiftWallet` check karo. Pehle counter par chal jaata hai. Doosra counter, jise `Rechargeable` par bharosa karne wale ne likha, exception khaata hai.

### Optimal

`GiftWallet` ko seedha `Wallet` banao. Ab koi use recharge karne ko keh hi nahi sakta. Balance aur sambhal kar chalne wala `pay` do jagah chahiye, isliye wo `Purse` mein jaate hain, aur har wallet ke paas apna ek hota hai. Isse code common hota hai, vaada nahi.

```text
      «interface» Wallet
      balance, pay
        ^            ^
        |            |
   GiftWallet   «interface» Rechargeable
        |         recharge
        |            ^
        |            |
        |       RechargeWallet
        |            |
        +--> Purse <-+     each wallet owns one Purse
```

## Code likho

Ek `GiftWallet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a bonus hai aur extra space O(w) hai.

Aam galti: Exception ki jagah khaali `recharge` likh dena. Program ab rukta nahi, par wallet ab bhi jhooth bolta hai: wo list mein hai, aur bonus chupchaap gum ho jaata hai.

**Inherit tab karo jab parent ka har vaada nibha sako, sirf uska code lene ke liye nahi.**
