## Samasya

**Ek hi method se bill ko koi bhi discount istemal karne do.**

```text
Input            Output
6                240
item 120 2       166
flat 50 200      166
percent 10 100
total
payable
payable
```

Dono discount 240 par nikalte hain: 50 aur 24 kam hote hain, isliye 166 bachta hai. Doosri baar poochhne par bhi wahi jawab hai.

## Samasya samjho

- `Discount` ek vaada hai: jiske paas `amountOff` hai, wo bill par lag sakta hai.
- `least` ka niyam `FlatOff` ka hai, `cap` ka niyam `PercentOff` ka. `Bill` dono nahi jaanta.
- Saamaan discount ke baad bhi aa sakta hai, isliye poochhne se pehle kuch nahi nikalte.

> **Note:** Isi ko polymorphism kehte hain: call ek, matlab object tay karta hai.

## Hal tak pahuncho

### Example 1: chai ki dukaan ka shaam ka bill

Saamaan 90 ka aur do discount, 80 se upar 20 flat aur 10 % jo 5 tak hai. 90 par unke jawab 20 aur 5 hain, aur 65 bachta hai. 10 aur jodo to jawab phir 20 aur 5 hain, aur 75 bachta hai.

**Kyun ye example?** Doosra sawaal dikhata hai ki discount usi waqt ka bill dekhte hain.

### Brute force

Ek `payable` likho jisme har kism ka apna `if` ho. Jo kism pata hain unpar sahi hai. Nayi kism aayi to `Bill` phir kholna padega, aur program ka `RoundDown` kabhi gina nahi jaata.

### Optimal

Har kism ko `amountOff` wali apni class do. `Bill` list rakhta hai, total ek baar leta hai, jawab jodta hai aur 0 par rukta hai. Nayi kism matlab nayi class, aur `Bill` band rehta hai.

```text
        «interface»
         Discount <-------------- Bill
       amountOff(total)    0..*   addItem, addDiscount
        ^     ^     ^             total, payable
        |     |     |
  FlatOff PercentOff RoundDown (the program's)
```

## Code likho

Ek `Bill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) for a question hai aur extra space O(d) hai.

Aam galti: `Bill` ke andar `isinstance`, `instanceof` ya naam wala field dekhna. Tumhari do classes par chal jaata hai, aur kisi aur ki likhi pehli class par fail.

**Object se ye mat poocho ki wo kya hai, wo maango jo tumhe chahiye.**
