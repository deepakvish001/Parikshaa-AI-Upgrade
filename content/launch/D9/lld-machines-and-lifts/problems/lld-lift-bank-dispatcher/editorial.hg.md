## Samasya

**Lifts bank ki hon, aur unme se chunna ek alag object ka kaam ho.**

```text
Input       Output
11          1
bank 2 10   1
call 4      0
call 4      1
call 12     2
tick 4      1
call 1      1
call 5      2
rule busy   1@4:5,9 2@0:1,3
call 9
call 3
show
```

Doosre sample mein niyam baari baari chalta hai: 1, 2, 3 aur phir 1. Lift 1 bahar jaati hai to uske do floors usi niyam se hokar lifts 2 aur 3 tak pahunchte hain.

## Samasya samjho

- Chunna aur chalna do alag kaam hain. Niyam aksar badalta hai, chalna kabhi nahi.
- View ek copy hai. Dispatcher use sort kare, khaali kare ya rakh le.
- Jawab sirf ek ichchha hai. Kaun si lift service mein hai, ye sirf bank jaanta hai.

> **Note:** `takeOut` phir `call` ka hi istemal karta hai, isliye jaanch, niyam aur mana karna ek hi baar likha hai.

## Hal tak pahuncho

### Example 1: ek clinic ki do lifts

Lift 1 ke stops 4 aur 6 hain, lift 2 ka koi nahi. Lift 1 ko repair chahiye. Bank use bahar mark karta hai, `4, 6` le leta hai aur dono floors ke liye call karta hai. Niyam ko sirf lift 2 dikhti hai, jiske paas ab 4 aur 6 hain.

**Kyun ye example?** Niyam ko repair ka pata hi nahi chalta; use bas ek view kam milta hai.

### Brute force

Niyamon ko `call` ke andar `if` se likho. Do niyam theek baith jaate hain. Teesre ke liye us class ko badalna padega jo lifts bhi chalati hai, aur bahar ka niyam lag hi nahi sakta.

### Optimal

Har niyam ko `choose` wali class mein rakho. Asli lift ki ek chhoti class ho, jo khud chalti hai aur apna view khud banati hai. Bank pehle se aa rahi lift dhoondhta hai, ek baar poochta hai, id jaanchta hai aur stop jodta hai.

```text
  LiftBank -----------------------> «interface» Dispatcher
  call, tick, views          1        choose(floor, views)
  setDispatcher                          ^      ^      ^
  takeOut, putBack                       |      |      |
     |                          NearestLift LeastBusy  the program's:
     | 1..*                                            Turns, Last, Fixed
     v
    Car  -- makes a copy -->  LiftView
    id, floor, stops,         id, floor, stops
    in service
```

## Code likho

Ek `LiftBank` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · s) for a call hai aur extra space O(c · s) hai.

Aam galti: View mein stops ki asli list de dena. Sab chalta hai jab tak koi niyam us list ko sort ya khaali na kare, aur phir log us lift ka wait karte hain jo unhe bhool chuki hai.

**Kisi aur ke object ko copies do, aur jo wo lautaye use jaancho.**
