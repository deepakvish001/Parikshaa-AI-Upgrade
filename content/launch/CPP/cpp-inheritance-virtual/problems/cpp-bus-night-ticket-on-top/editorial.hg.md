## Samasya

**Jab parent ka data private ho to uske answer ko aage kaise badhayein?**

```text
Input       Output
10 2 20 3   20
1 5         40
2 5         70
3 5 2       130
```

Teeno ticket ka din wala fare 20 hai. Raat ka ticket 20 jodkar 40 banata hai, aur luggage ticket do bags ke 30 jodkar 70. Total 130 hai.

## Samasya samjho

- Program `fare` ko `Ticket*` se call karta hai, isliye asli object wala version chalta hai.
- Bag charge `km` par depend karta hai, raat ka extra nahi.

> **Note:** har level sirf apna naya hissa jodta hai.

## Hal tak pahuncho

### Example 1: ek luggage ticket

Base 4, rate 3, extra 6, 10 km ki trip aur 2 bags lo. `LuggageNightTicket::fare` `NightTicket::fare` ko call karta hai, jo `Ticket::fare` call karke 34 paata hai. Wo 6 jodkar 40 lautata hai. Luggage level 30 jodkar 70 lautata hai.

**Kyun ye example?** calls ek ek level upar chadhti hain aur jod wapas aate hue hota hai.

### Brute force

Children apne `base` aur `rate` rakh kar poora formula dobara likh sakte hain. Isse data do jagah ho jaata hai, aur din ka rule badle to raat ke tickets purana hi rakhte hain.

### Optimal

Dono children ke `fare` par `override` lagao. `NightTicket` `Ticket::fare(km) + extra` lautata hai. `LuggageNightTicket` `NightTicket::fare(km)` leta hai aur `km > 0` hone par hi `15 * bags` jodta hai. `Ticket::` zaroori hai: `fare` ke andar sirf `fare(km)` khud ko baar baar call karta rahega.

## Code likho

Ek `LuggageNightTicket` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: luggage class se `Ticket::fare` call karna, jisse raat ka extra chupchaap chhoot jaata hai.

**Pehle seedhe parent se poochho, phir apna hissa jodo.**
