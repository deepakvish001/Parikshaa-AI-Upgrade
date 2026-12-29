## Samasya

**Aisa board game chalao jiske players koi bhi ho sakte hain aur beech mein badal sakte hain.**

```text
Input              Output
6                  ok ok ok ok win over
game a 3 3 2 x o   oo. xxx ...
near a x 4         x
near a o 0
play a 6
show a
winner a
```

`x` 4, 3 aur 5 par jaata hai, har baar 4 ke sabse paas ka khaali cell, aur wahi beech ki row hai. Aakhri step sirf batata hai ki game khatam hai.

## Samasya samjho

- Player ek hi sawaal ka jawab deta hai: tumhe kaun sa cell chahiye? Wo board par khud kabhi nahi likhta.
- Board, baari aur rules game ke paas hain, aur `refused` sirf wahi bolta hai.
- Mark se player tak ka map ho to `seat` ek line ka kaam hai.

> **Note:** Baari sahi moves ki ginti se nikalti hai, isliye mana hui maang use hila nahi sakti.

## Hal tak pahuncho

### Example 1: chhote tournament ka ek match

Size 2 ke board par, `need` 2 ke saath, `x` 0 maangta hai aur mil jaata hai. `o` bhi 0 maangta hai aur mana hota hai. Baari abhi bhi `o` ki hai, aur uski agli maang 3 sahi hai. Phir `x` 1 leta hai aur upar ki row se jeet jaata hai.

**Kyun ye example?** Beech ka inkaar dikhata hai ki sirf sahi move hi baari ginta hai.

### Brute force

`step` mein har tarah ke player ka `if` daalo, aur har move ke baad poore board mein line dhoondho. Har naya player game ko phir se khulwata hai, aur program ke apne players kabhi baith nahi paate.

### Optimal

`Game` jiski baari hai us player se `choose` ke zariye poochta hai aur nayi list deta hai. Wo number check karta hai, mark lagata hai aur us cell se guzarti chaar lines dono taraf dekhta hai. `Nearest` ko baari ya line ka kuch pata nahi, aur `Game` ko ye pata nahi ki choice kaise bani. Isliye dono akele badal sakte hain.

```text
     «interface»                      Game
       Player  <------------- cells, marks, turn, winner
    choose(cells)  one a mark seat(mark, player)
     ^     ^    ^             step, turn, winner, rows
     |     |    |
  Nearest  |  Scribbler (the program's)
         Script (the program's)
```

## Code likho

Ek `Game` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size^2) for a step hai aur extra space O(size^2) hai.

Aam galti: Player ko cells ki asli list dena. Achhe players ke saath chal jaata hai. Jo pehla player list par kuch try karega, wo tumhara board bhar dega.

**Player maange, faisla game kare.**
