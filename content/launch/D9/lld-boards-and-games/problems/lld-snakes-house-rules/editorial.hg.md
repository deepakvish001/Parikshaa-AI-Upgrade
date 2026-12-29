## Samasya

**Snakes and ladders ko kisi bhi house rules ke saath khelo, un rules ke saath bhi jo tumne dekhe nahi.**

```text
Input                   Output
7                       yes
game a 20 2 asha ravi   no
jump a 3 11             11 6 8 15 14
jump a 3 5              ravi
again a 6               -
roll a 5 3 6 2 4 6
turn a
winner a
```

Asha 3 se 11 tak ladder leti hai. 6 aane par Ravi dono baar phir roll kar sakta hai, isliye ant mein baari usi ki rehti hai.

## Samasya samjho

- Roll ke chaar steps kabhi nahi badalte, isliye wo `Game` ke hain.
- Rule do chhote sawaalon ka jawab deta hai, aur zyadatar rules ko ek hi se matlab hota hai.
- Snake aur ladder ek hi cheez hain: ek square jo doosre par le jaata hai.

> **Note:** Diya hua interface khud "koi badlaav nahi" bolta hai, isliye har rule sirf apna method likhta hai.

## Hal tak pahuncho

### Example 1: chhutti ki shaam cousins ke saath

Board 15 squares ka hai, `Bounce(15)` ke saath. Tara 13 par hai aur 4 aata hai. Dice 17 bolta hai, jo do zyada hai, isliye wo wapas 13 par aati hai. Wo hili nahi, isliye 13 se shuru hone wala snake bhi nahi kaatta.

**Kyun ye example?** Isse dikhta hai ki game jump dhoondhne se pehle naye square ko purane se kyun milata hai.

### Brute force

Har rule ke flag ke saath ek lamba `roll` likho. Do rules hote hi sawaal aata hai ki pehle kaun, aur wo kram tumhare code mein pakka ho jaata hai. Program ke `Slip` ki usme koi jagah nahi.

### Optimal

`Game` rules ki list rakhta hai. Target us list se guzarta hai, aur ek rule jo return kare wahi agle ko milta hai. Phir game board ka ant check karta hai, ek jump leta hai aur rules se poochta hai ki phir roll karna hai ya nahi. Kram wahi hai jisme rules jode gaye, use ghar chunta hai, tumhari class nahi.

```text
          Game ----------------------> «interface» HouseRule
  last, names, squares, jumps   0..*   move(at, roll, to)
  addJump, addRule, roll      in order again(roll, square)
  where, turn, winner                   ^
                                        |
       +-----------+----------+---------+--+---------+
       |           |          |            |         |
   StartWith    Bounce    RollAgain      Slip      Rest
                                       (the program's own)
```

## Code likho

Ek `Game` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a roll with r rules hai aur extra space O(r + s) hai.

Aam galti: `again` bahut jaldi poochna, dice wale square ke saath. Snake ya slip ke baad token kahin aur khada hota hai, aur square wale rule ko wahi square dikhna chahiye.

**Steps game mein rakho aur fark rules mein.**
