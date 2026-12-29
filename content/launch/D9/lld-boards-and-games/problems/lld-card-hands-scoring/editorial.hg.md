## Samasya

**Deck se hands mein cards baanto aur un hands ko kisi bhi rule se score karo.**

```text
Input                                             Output
6                                                 yes
table a 2 asha ravi 8 7h 12s 7c 3s 9h 13d 2c 5c   23
deal a 3                                          23
score a asha pips 25                              28
score a ravi pips 25                              asha
score a asha pairs 5 pips 25
best a suit
```

Dono hands ke 23 pips hain. Pair wala rule Asha ke do 7 ke liye 5 jodta hai, aur suit wala rule uske 7h aur 9h ko pasand karta hai.

## Samasya samjho

- `Deck` cards ka kram jaanta hai, `Table` jaanta hai kiske paas kya hai, aur `Scoring` jaanta hai unki keemat.
- `deal` pehle deck se poochta hai ki cards kaafi hain ya nahi, isliye mana hua deal koi nishaan nahi chhodta.
- `WithPairs` ek rule hai jo apne andar ek rule rakhta hai: apne jaisa, tumhara, ya program ka.

> **Note:** Card banne ke baad kabhi nahi badalta, isliye list ki copy kaafi hai aur cards khud share ho sakte hain.

## Hal tak pahuncho

### Example 1: hostel ki ek baarish wali dopahar

Tara ke paas 6d, 6s aur 10d hain. `BestSuit` `d` ke liye 16 bolta hai. Uske upar bonus 4 wala `WithPairs` ye 16 leta hai, ek rank do baar paata hai aur 20 deta hai. Uske upar bonus 1 wala ek aur `WithPairs` 21 deta hai.

**Kyun ye example?** Har layer apna hissa jodti hai, bina ye jaane ki andar kya hai.

### Brute force

Hand ko har rule ka ek score method do, aur pairs wale har rule ka ek aur. Har naye mel ke saath methods badhte hain, aur program ka `Ends` poocha hi nahi ja sakta.

### Optimal

Cards hilana aur points ginna alag rakho. `Table` cards ki copy kisi bhi mile hue `Scoring` ko deta hai aur jawab milata hai. `WithPairs` ranks ginta hai aur `inner` ko nayi copy deta hai. Naya rule, ya naya mel, ek naya object hai, aur `Table` waisa hi rehta hai.

```text
   Table ----------------> Deck ----------> Card
 names, hands       1    draw, putUnder  0..*  rank, suit
 deal, swap, hand        left
 score, best
     |  asks
     v
 «interface» Scoring <-----------------------+
   score(cards)                              | inner
    ^      ^        ^          ^             |
    |      |        |          |             |
  Pips  BestSuit  Ends     WithPairs --------+
              (the program's)
```

## Code likho

Ek `Table` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) for a score of h cards hai aur extra space O(c) hai.

Aam galti: `hand` se hand ki apni list return kar dena. Tab tak sahi lagta hai jab tak koi use print karne ke liye sort ya khaali na kar de, aur player ke cards gayab ho jaate hain.

**Jo list class ki seema paar kare, wo copy bankar paar kare.**
