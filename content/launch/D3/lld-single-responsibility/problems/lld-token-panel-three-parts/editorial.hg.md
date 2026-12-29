## Samasya

**Panel ke calls wahi rakho aur uske teen kaam teen hisson mein daalo jo badle ja sakein.**

```text
Input                  Output
10                     1
panel east arrival 2   2
take east plain        3
take east senior       1
take east plain        2
call east 4            3
call east 1            3:3 1:2
call east 3            1
board east             0
served east 1
served east 2
```

Arrival line 1, 2, 3 deti hai. Board ka size 2 hai, isliye counter 4 ka call gir gaya. Tally ko counter 1 ka ek call pata hai aur counter 2 ka koi nahi.

## Samasya samjho

- Agla kaun hai ye line tay karti hai, aur ye niyam kisi aur ko nahi pata.
- Kya dikhega ye board tay karta hai, tally sirf ginti hai.
- Panel aakhri token ka number rakhta hai, aur kuch nahi.

> **Note:** Panel istemal karne wale ko koi badlaav nahi dikhta: wahi naam, wahi jawab.

## Hal tak pahuncho

### Example 1: do kamron wali clinic

Token 1 aur 2 liye gaye. Kamra 1 ne 1 bulaya, kamra 1 ne 2 bulaya, kamra 2 ne bulaya aur use 0 mila. Board par sirf `1:2` hai, aur tally kamre 1 ke liye 2 bolti hai.

**Kyun ye example?** Isme dono niyam dikhte hain jo ek ek jagah rehte hain: board par kamra ek baar, aur koi na ruka ho to chuppi.

### Brute force

Purane panel mein flag jodo, ek seniors ka aur ek loud board ka. Har method mein har flag ka ek `if` ugta hai, aur teesri tarah ki line matlab sab kuch phir se padhna.

### Optimal

Har hissa aisa likho ki akela padha ja sake: ek queue, ek chhoti list, ek map. Panel ko ye constructor mein milte hain. `take` number deta hai aur line mein daalta hai; `call` line se poochta hai, aur token aaya ho tabhi baaki ko batata hai. Ab koi bhi hissa badla ja sakta hai, aur har ek ko bina panel ke test kar sakte ho.

```text
                CounterPanel
         take, call, board, served
          /          |          \
     «Line»       «Board»       «Tally»
   join, next   show, text    add, count
     ^    ^       ^     ^          ^
     |    |       |     |          |
 Arrival  |  LastCalls  |    CounterTally
  Line    |   Board     |
      SeniorLine    LoudBoard     (the program's)
```

## Code likho

Ek `CounterPanel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a call, s the size of the board hai aur extra space O(w + c), people waiting and counters hai.

Aam galti: Hisse banana par panel ko apni queue bhi rakhne dena. Arrival line ke saath sab chalta hai, aur pehli `SeniorLine` chupchaap andekhi reh jaati hai.

**Achhi front class batati hai kaun kya karega, aur khud usme se kuch nahi karti.**
