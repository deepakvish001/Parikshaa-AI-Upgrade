## Samasya

**Trip ki recipe ek baar likho, aur alag alag builders ko usse alag sheets banane do.**

```text
Input              Output
4                  day 1 ride nashik goa 450
stop goa 450 2     day 1 meal highway
stop hampi 300 0   day 1 stay goa 2
home nashik        day 3 ride goa hampi 300
text 520           day 3 meal hampi
                   day 3 ride hampi nashik 520
                   day 3 meal highway
```

Director kehta hai ride, meal, stay, ride, meal, ride, meal. Text builder har call ko ek line banata hai aur do nights ke baad din ko 1 se 3 par le jaata hai.

## Samasya samjho

- Trip mein kya hota hai, ye director ki jaankari hai. 300 km ka niyam wahin hai aur kahin nahi.
- Step ka matlab kya hai, ye builder ki jaankari hai: text ki ek line, ya ek rakam.
- `lines()` aur `total()` interface mein nahi hain, kyunki results ke type alag hain. Builder caller ne banaya, wahi usse seedha poochta hai.

> **Note:** Ye director wala builder pattern hai.

## Hal tak pahuncho

### Example 1: nashik mein ek din

Home pune hai, ek stop nashik 210 km par, 0 nights, wapsi 210 km. Director `travel`, `meal`, `travel` call karta hai. 3 per km aur 80 per meal par cost builder ke paas 630, 710 aur phir 1340 hota hai.

**Kyun ye example?** Inhi teen calls se text builder teen lines banata.

### Brute force

Text ke liye ek function aur daam ke liye ek likho. Dono stops par loop karte hain aur dono highway ka niyam jaante hain. Limit badle to ek chhoot jaata hai, aur plan aur daam mel nahi khaate.

### Optimal

`plan` stops par chalta hai aur sirf itna yaad rakhta hai ki abhi hum kahan hain. Private `ride` jaane aur lautne dono ke liye `travel` aur highway ka meal karta hai. Har builder apni chhoti state rakhta hai. Teesri sheet matlab nayi class, aur director band rehta hai.

```text
  TripDirector(home) -- plan --> «interface» TripBuilder
  the order of steps             travel, stay, meal
                                    ^    ^    ^
              +---------------------+    |    +-- the program's own
              |                          |
      TextPlanBuilder            CostSheetBuilder
      day, lines[]               prices, sum
      lines()                    total()
```

## Code likho

Ek `TripDirector` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a plan hai aur extra space O(s) hai.

Aam galti: Trip ka niyam kisi ek builder mein daal dena, jaise highway ka meal text mein. Wo sheet sahi dikhti hai, aur baaki sab mein wo chhoot jaata hai.

**Kram ek jagah pata hota hai, har builder sirf apna result jaanta hai.**
