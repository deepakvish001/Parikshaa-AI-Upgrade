## Samasya

**Meter se class wala sawaal hatao, phir use tariff badalne do.**

```text
Input                        Output
7                            40000
slab home-rate 100 300 500   2000
flat shop-rate 2000 400
meter flat7 home-rate
meter shop shop-rate
use flat7 90 30
due flat7
due shop
```

Slab tariff flat 7 ke liye 100 · 300 + 20 · 500 = 40000 nikalta hai. Shop ka flat tariff bina kisi unit ke bhi 2000 batata hai.

## Samasya samjho

- Tariff rates aur niyam rakhta hai. Units meter ke hain, kyunki ek tariff kai meters ka ho sakta hai.
- `due()` kisi bhi waqt aur jitni baar chaho poochha ja sakta hai.
- Switch ke baad purana hissa sirf ek number hai; uska tariff kisi ko phir nahi chahiye.

> **Note:** Is badlaav ko "replace conditional with polymorphism" kehte hain. Pehle behaviour wahi rehta hai, nayi zaroorat uske baad aati hai.

## Hal tak pahuncho

### Example 1: do tariffs par ek pump

Pump 2 paise par 5 units use karta hai aur 3 paise par switch karta hai. Usi waqt 10 likh liya jaata hai aur counters 0 ho jaate hain. 4 aur units ke baad use 10 + 12 = 22 dena hai.

**Kyun ye example?** Jo hissa abhi badal sakta tha, switch use ek pakka sum bana deta hai.

### Brute force

Solar ke liye chauthi branch jodo aur saari readings unke tariff ke saath list mein rakho. Agla tariff aane tak chalta hai, aur har baar wo method kholna padta hai jo pehle se sahi bill de raha tha.

### Optimal

Pehla kadam: `due()` ki har branch ek class ke numbers use karti hai, isliye wo us class mein `cost` ban kar chali jaati hai. `due()` ek call reh jaata hai. Doosra kadam: `switchTo` `due()` ko band sum mein rakhta hai, counters 0 karta hai aur naya tariff leta hai. `due()` us sum mein abhi ka hissa jodta hai. Switch hat jaane ke baad doosra kadam kuch chhoti lines hai.

```text
            «interface»
              Tariff <------------ Meter
         cost(day, night)    1     day, night, closed sum
     ^       ^       ^     ^       use, switchTo, due
     |       |       |     |
    Slab    Flat   Night  Solar (the program's)

  tariffs hold rates only; the units belong to the meter
```

## Code likho

Ek `Meter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for each call hai aur extra space O(1) for a meter hai.

Aam galti: Units ko tariff object mein rakhna kyunki formula wahan hai. Tab ek tariff wale do meters ek doosre ka paisa bharte hain.

**Jab code niyam chunne ke liye class poochhe, to niyam galat jagah reh raha hai.**
