## Samasya

**Ek terminal kisi bhi bank se card le sake, bina kisi bank ke codes jaane.**

```text
Input               Output
6                   north c1 25000
open gate north 3   north c1 25000
north 91 0 51       paid
pay gate c1 250     north c2 8000
pay gate c2 80      declined
pay gate c2 40      north c2 4000
takings gate        paid
                    290
```

Pehla jawab 91 hai, isliye terminal phir poochta hai aur 0 milta hai. Code 51 inkaar hai aur do baar nahi poocha jaata. 250 aur 40 paid hue, kul 290.

## Samasya samjho

- North ko paise aur pehle card chahiye, South ko pehle rupees. Ye sirf gateways jaante hain.
- Jo jawab list mein nahi wo inkaar hai, isliye naya code loop nahi bana sakta.
- Takings terminal ki hain, bank ki nahi.

> **Note:** Jo class bahar ke interface ko tumhari zaroorat ka roop de use adapter kehte hain.

## Hal tak pahuncho

### Example 1: do koshish wala terminal

South ke jawab `wait`, `done`, `low` hain. 60 ka payment `wait` aur `done` sunta hai: doosri koshish mein paid. 90 ka payment `low` sunta hai aur turant declined. Takings 60 hain.

**Kyun ye example?** Yahi loop North ke liye bhi chalta, jiske jawab numbers hain.

### Brute force

`pay` mein bank ka `if` daalo, ek baar call se pehle aur ek baar baad. Do bank chalte hain. Teesra us method mein do aur branches laata hai jo sirf payment ke baare mein hona chahiye.

### Optimal

Wo teen shabd chuno jin par terminal sach mein kuch karta hai. Har gateway apne bank ki call aur jawab ko unme badalta hai. Terminal ke paas loop, tries aur takings rehte hain, aur koi bhi gateway diya ja sakta hai, `use` se bhi.

```text
                      «interface»
   Terminal --------> Gateway
   pay, use,          charge(card, rupees): paid, declined, busy
   takings              ^           ^            ^
                        |           |            |
              NorthGateway    SouthGateway    SlipGateway
                        |           |         (the program's)
                        v           v
                NorthLine         SouthLine
          swipe(card, paise)      transfer(rupees, card)
             0, 91, 96, ...       done, wait, ...
```

## Code likho

Ek `Terminal` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for a payment with t tries hai aur extra space O(1) for a terminal hai.

Aam galti: Aisa gateway banana jo bank ka code waise hi aage bhej de. Interface saaf dikhta hai, par terminal ko ab bhi pata hona chahiye ki 91 ka matlab kya hai.

**Bahar ke codes ko border par translate karo, aur andar apne shabd bolo.**
