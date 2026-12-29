## Samasya

**Console kisi bhi driver se fee le, bina ye jaane ki paisa kahan rakha hai.**

```text
Input                Output
7                    paid
driver ravi 100 60   paid
fee ravi 80          refused
fee ravi 50          30
fee ravi 40          130
left ravi            1
collected
refused
```

Ravi 80 card se aur 50 cash se deta hai. Phir card mein 20 aur cash mein 10 hai, isliye 40 refused: collected 130, refused 1.

## Samasya samjho

- `pay` ek hi sawaal ka jawab deta hai: poori fee mili ya nahi?
- "Pehle card, phir cash, dono kabhi nahi" driver ke paise ka niyam hai, isliye driver mein rehta hai.
- `left()` unke liye hai jo jaanna chahte hain. Console usse faisla nahi karta.

> **Note:** Yahi Law of Demeter hai: jo object mila hai usse baat karo, uske andar ke hisson ke hisson se nahi.

## Hal tak pahuncho

### Example 1: stationery ki dukaan

Card 40, cash 25. 30 ki fee ke baad card par 10 bachta hai. 25 ki fee cash khaali kar deti hai. 5 ki fee phir card se jaati hai. Collected 60, refused 0, left 5.

**Kyun ye example?** Aakhri fee dikhati hai ki har baar pehle card dekha jaata hai.

### Brute force

Console mein card, cash aur fleet ki alag branch bana do. Chalta hai, par ab console paisa rakhne ke teen tareeke jaanta hai, aur har naya tareeka use phir kholta hai.

### Optimal

Paise ka niyam `CardDriver.pay` mein le jao. `collect` ek call karta hai, rakam jodta hai ya refusal ginta hai, aur wahi jawab return karta hai. `FleetDriver` phir bina kisi badlaav ke chalta hai.

```text
   Console ----------------> «interface» Driver
   collect, collected,        pay(amount), left()
   refused                       ^          ^
                                 |          |
                            CardDriver   FleetDriver
                            card, cash   (the program's)
```

## Code likho

Ek `Console` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: `pay` se pehle console mein `left() >= amount` dekhna. Jis driver ke paas 30 aur 30 hain uske paas 60 bacha hai, phir bhi wo 50 nahi de sakta.

**Driver ko pay karne ko kaho; uska wallet mat kholo.**
