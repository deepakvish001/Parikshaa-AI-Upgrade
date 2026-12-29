## Samasya

**Kai kism ke offers ko ek bill par muqabla karne do, aur chunne ki jagah ek hi rakho.**

```text
Input                                 Output
6                                     total:170 three-two:30 pens-half:10 pay:130
put soap 30 5
put pen 10 2
free daily three-two soap 2 1
percent daily soap-ten soap 10
percent stationery pens-half pen 50
bill
```

Soap 150 ka aur pens 20 ke hain. `daily` mein muft soap (30) 10 % (15) se bada hai. Pens doosre group mein 10 bachate hain, isliye 130 bachta hai.

## Samasya samjho

- Offer apna niyam jaanta hai, doosre offers ke baare mein kuch nahi.
- Desk group, tie aur kaatna jaanta hai, soap ya percent ke baare mein kuch nahi.
- `BasketView` mein `put` aur `take` nahi hain: offer dekh sakta hai, badal nahi sakta.

> **Note:** Joda ya muft unit usi ek sawaal ka alag jawab hai: kitna bachta hai?

## Hal tak pahuncho

### Example 1: exam se pehle stationery ki dukaan

Basket mein 25 wali 4 notebooks hain, kul 100. `books` group mein ek offer 3 + 1 deta hai aur 25 bachata hai, doosra 20 % aur 20 bachata hai: 25 ginta hai. `card` group 90 kam karta, par 75 bacha hai, isliye 75 dikhta hai aur 0 dena hai.

**Kyun ye example?** Kaatne se bill sachcha rehta hai: total minus lines hamesha wahi hai jo dena hai.

### Brute force

Saare offers ke number desk mein rakho aur `if` ki chain se nikalo. Har nayi kism us method ko lamba karti hai, aur program ke `BigBasket` ki baari kabhi nahi aati.

### Optimal

Har kism `saving` wali ek class hai. Desk har group ki list rakhta hai aur bill bante waqt sabse poochta hai. Sabse badi saving leta hai, barabar par pehli, use bache hue tak kaatta hai aur aage badhta hai. Koi saving yaad nahi rakhi jaati, kyunki agla basket alag hai.

```text
   «interface»            «interface»
    BasketView <--------- Offer  <------------- OfferDesk
 count, price,   asks   name, saving   0..*    addOffer, endOffer
 total                    ^                    bill
     ^                    |                    (offers by group)
     |                    +-- FreeUnits
   Basket                 +-- ItemPercent
  put, take               +-- PairPrice
                          +-- BigBasket (the program's)
```

## Code likho

Ek `OfferDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for a bill with f offers hai aur extra space O(f + i) for i items hai.

Aam galti: Sirf aakhri payment ko 0 par rokna. Tab lines aisi savings dikhati hain jo kabhi di hi nahi gayi.

**Offers jawab dete hain, desk chunta hai.**
