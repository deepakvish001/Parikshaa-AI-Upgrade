## Samasya

**Darwaze ko events se chalao, aur state object ko tay karne do ki har event ka matlab kya hai.**

```text
Input           Output
12              closed
door left 3 5   opening
state left      open
call left       closing
wait 2          closed
state left      open@0 stop@3 close@8 stop@11
wait 1
state left
wait 5
state left
wait 3
state left
motor left
```

Ek call se sab shuru hota hai. Phir timers darwaze ko open, closing aur closed se le jaate hain, aur motor ki list mein second 0, 3, 8 aur 11 hain.

## Samasya samjho

- State mein aate hi jo hota hai wo `enter` mein ek baar likha hai, chahe jis teer se aaye.
- Darwaza zyada se zyada ek timer ka intezaar karta hai. `go` uska number bhulata hai, phir naya state doosra maang sakta hai.
- Beam aur ginti darwaze mein rehti hain, kyunki kai states ko chahiye.

> **Note:** Motor aur timer bahar se aate hain, isliye test apni ghadi laga sakta hai aur kisi ko rukna nahi padta.

## Hal tak pahuncho

### Example 1: bazaar ki building ki maal wali lift

Darwaza 2 second mein khulta hai aur 4 second rukta hai. Second 5 par koi button dabata hai, isliye ab timer 3 ka intezaar hai, timer 2 ka nahi. Second 6 par timer 2 khatam hota hai: number galat hai aur kuch nahi hota. Second 9 par timer 3 khatam hota hai aur darwaza band hone lagta hai.

**Kyun ye example?** Der se aaya signal bina kisi cancel ke bekaar ho gaya.

### Brute force

Har event ko state ke naam par `if` se likho aur har raaste par motor aur timer ko call karo. Chhe states aur chhe events hain, aur bhoola hua raasta tabhi dikhta hai jab do events paas paas aayein.

### Optimal

Har state ko class do jo sirf apne kaam ke events badalti hai; base class baaki ignore karti hai. State mein jaane ka akela raasta `go` hai, isliye aana hamesha poora hota hai. Open aur held ka chunaav ek baar `standOpen` mein hai.

```text
  «interface» Motor <---- LiftDoor ----> «interface» Timer
  open, close, stop       beam, count,   after(seconds)
                          waited number
                             |  1
                             v
                         DoorState
                 enter, call, close, block,
                   clear, reset, timeUp
                             ^
     +--------+--------+-----+--+---------+--------+
  Closed   Opening   Open     Held    Closing    Alarm
```

## Code likho

Ek `LiftDoor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for an event hai aur extra space O(1) for a door hai.

Aam galti: Har `timeUp` ko abhi wala maan lena. Jab tak koi button na dabaye ye chalta hai, baad mein darwaza jaldi band kar deta hai.

**States ko react karne do, darwaze ko yaad rakhne do, aur der se aaye har signal ko jaancho.**
