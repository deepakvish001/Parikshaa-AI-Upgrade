## Samasya

**Chargers aur passes jodo, aur tariff ko ek hi jagah rakho.**

```text
Input                     Output
14                        2
park 3 20 5 1 1           1
minutes card 100          0
give red card             3
enter red plain 0         yes
enter blue electric 10    no
enter green electric 10   -
enter white plain 20      20
charge blue 6             70
charge red 6              90
free                      -1
leave red 130
fee blue 130
leave blue 131
leave blue 131
```

`red` ka pass 130 mein se 100 minutes sambhalta hai, isliye ek ghanta dena padta hai. `blue` ke paas pass nahi hai, wo ghante aur units dono deti hai.

## Samasya samjho

- Purana code tariff do baar likhta hai, `fee` mein aur `leave` mein. `leave` ko `fee` call karne do, aur naye niyam ek method mein jaate hain.
- Car ko kaun sa slot mile ye car park ka kaam hai. Stay ke kitne minutes ka paisa lage ye pass ka kaam hai.
- Pass car ka hota hai, stay ka nahi. Isliye car park use plate ke saath rakhta hai aur fee poochhte waqt dekhta hai.

> **Note:** Ek sawaal ko agle sawaal ka jawab nahi badalna chahiye.

## Hal tak pahuncho

### Example 1: market mein ek pass wale do bhai

Pass mein 150 minutes hain, ek ghanta 10 ka hai. Pehla bhai 100 minutes par poochta hai aur 0 sunta hai. Wo 110 par nikalta hai aur 0 deta hai, aur 40 minutes bachte hain. Doosra 120 minutes baad nikalta hai, isliye 80 ka paisa dena hai: 2 shuru hue ghante, 20 rupaye.

**Kyun ye example?** 100 wale sawaal ne kuch kharch nahi kiya, aur dono cars ke paas wahi object tha.

### Brute force

Har car mein period aur balance rakho, `fee` aur `leave` dono mein har ek ke `if` ke saath. Tab do cars ke do balance ho jaate hain, aur `FreeStays` ka to koi field hi nahi.

### Optimal

`Pass` mein ek sawaal hai, `minutesToPay`, aur ek ghatna, `stayed`. `fee` sirf poochta hai. `leave` `fee` ke zariye poochta hai, pass ko ek baar batata hai aur slot khaali karta hai. Pass rate nahi jaanta, aur car park pass ki kism nahi jaanta.

```text
   CarPark ------------> Stay (slot, since, units)   one a car inside
   enter, charge
   fee, leave, free
      |  plate -> pass
      v
   «interface» Pass
      minutesToPay(from, to)   asks, changes nothing
      stayed(from, to)         tells, once a stay
      ^           ^            ^
   PeriodPass  MinutesPass  FreeStays (the program's)
```

## Code likho

Ek `CarPark` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(slots) for a command hai aur extra space O(slots + cars) hai.

Aam galti: `minutesToPay` ke andar hi prepaid minutes kaat lena. Jab tak har car sirf nikalti hai, sahi lagta hai. Jo pehla driver nikalne se pehle poochta hai, uske wo minutes kat jaate hain jo usne istemal nahi kiye.

**Poochhna aur badalna do alag methods mein rakho.**
