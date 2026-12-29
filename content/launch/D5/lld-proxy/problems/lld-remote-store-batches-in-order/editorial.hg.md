## Samasya

**Door ke store ki jagah khade ho, kai calls ek trip mein bhejo, aur har read ko theek wahi writes dikhao jo usse pehle hue.**

```text
Input          Output
9              no
store shop 3   yes
put shop a 5   5
get shop a     none
ready 1        0
get shop b
ready 1
value 1
value 2
waiting shop
```

a ka write, uska read aur b ka read teen ka batch banate hain. Jawab `ok`, 5 aur `none` hain.

## Samasya samjho

- Trip dheemi hai, operation sasta. Isliye trips ki ginti maayne rakhti hai.
- `get` ko jawab banne se pehle hi kuch dena hai: ek `Later`.
- Bhejne ke baad list remote ki ho jaati hai.

> **Note:** Ye remote proxy hai. Callers `Store` istemal karte hain aur lists, trips ya jawab kabhi nahi dekhte.

## Hal tak pahuncho

### Example 1: chai ki dukaan jo ek ladke ko bazaar bhejti hai

Limit 4 hai. `put milk 2`, `get milk`, `put milk 6`, `get sugar`: ladka chaar parchi lekar jaata hai aur milk ke liye 2 aur sugar ke liye `none` laata hai. Store mein ab 6 hai, aur pehle reader ke paas ab bhi 2 hai.

**Kyun ye example?** Dikhta hai ki read line mein apni jagah ka hota hai, trip ke waqt ka nahi.

### Brute force

Har call turant bhejo. Kram bigad hi nahi sakta, par sau calls wala page sau baar intezaar karta hai.

### Optimal

Operations ki ek line rakho aur uske saath, jagah ke hisaab se, kaun jawab ka intezaar kar raha hai. `flush` pehle nayi khaali line shuru karta hai, phir purani bhejta hai aur jagah ke hisaab se jawab bharta hai. `value()` bhi wahi `flush` call karta hai, isliye store se bahar jaane ka ek hi raasta hai. Share karne ke liye table mein har key ka aakhri waiting read hai; us key ka write use hata deta hai.

```text
              «interface» Store                «interface» Later
          put, get, flush, waiting               ready, value
                    ^                                 ^
                    |        makes and fills          |
              BatchedStore ---------------------> your class
               |        |    <---------------------  flush, if
        0..max |        | send(ops)                  not ready
               v        v
              Op    «interface» Remote <--- FarStore (the program's)
```

## Code likho

Ek `BatchedStore` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call, O(b) for a trip of b operations hai aur extra space O(b) hai.

Aam galti: Zaroori value ko uski apni trip se laana. Wo waiting writes se aage nikal jaati hai, aur reader ko wahi nahi dikhta jo usi program ne abhi likha tha.

**Ek line aur bahar jaane ka ek raasta, kram apne aap bana rehta hai.**
