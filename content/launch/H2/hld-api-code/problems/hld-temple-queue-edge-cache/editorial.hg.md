## Samasya

**Har request ka jawab uski chalne wali copy se do, uski umar dekh kar, aur copies ko utni hi kam origin calls se naya rakho jitni niyam ijaazat dete hain.**

```text
Input                             Output
10                                miss 40min/hi fetch
put /wait 40min 10 20 keep lang   hit 40min/hi
get 0 /wait lang=hi               miss 40min/ta fetch
get 4 /wait phone=7 lang=hi       stale 40min/hi refresh
get 5 /wait lang=ta               stale 40min/hi
put /wait 55min 10 20 keep lang   hit 55min/hi
get 10 /wait lang=hi              hit 40min/ta
get 12 /wait lang=hi
land 13
get 14 /wait lang=hi
get 14 /wait lang=ta
```

Hindi copy 0 par store hoti hai. 10 par uski umar `max_age` ke barabar hai, isliye wo stale hai: yatri ko wo turant milti hai, aur ek refresh 13 par `55min` laata hai.

## Samasya samjho

- `max_age` batata hai copy kab tak achhi hai; `swr` batata hai ki nayi ke aane tak purani kab tak dikhayi ja sakti hai.
- `vary` un headers ke naam hain jo page badalte hain. Kam hon to logon ko galat page milta hai, zyada hon to cache bekaar ho jaata hai.
- Refresh me samay lagta hai, aur uske aane tak cache ki duniya badal sakti hai.

> **Note:** Kisi path ki pehli request hamesha miss hoti hai, isliye uska response edge ko `vary` ki list sikha deta hai.

## Hal tak pahuncho

### Example 1: ek refresh jo bahut der se aata hai

`max_age` 2, `swr` 3. Copy A 0 par store hoti hai. 2 par ek request ko A milti hai aur refresh shuru hota hai. 6 par A zyada purani hai: ek miss copy B store karta hai. 7 par A wala refresh us jawab ke saath aata hai jo origin ne 2 par diya tha. Cache me ab B hai, A nahi, isliye jawab chhod diya jaata hai.

**Kyun ye example?** Use store karte to jo yatri second 6 ka page dekh sakte the, unhe second 2 ka page dikhta.

### Brute force

Ab tak ki saari copies ek list me rakho aur har baar usme dhoondho. 2000 lines par ek request 2000 copies tak dekh sakti hai, jinme zyadatar mar chuki hain.

### Optimal

Aisi dictionary rakho jiski key path aur uske `vary` headers ki values ho. Copy ke paas apna samay, response aur "refresh raaste me" ka nishaan hota hai. `refresh` ko diya function khud copy ko yaad rakhta hai; chalne par wo use dictionary wali copy se milata hai aur alag ho to ruk jaata hai.

## Code likho

Ek `Edge` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) per call for h headers in vary hai aur extra space O(copies) hai.

Aam galti: Refresh ka nishaan copy ke bajay key par rakhna. Tab purana refresh nayi copy ka nishaan mita deta hai, aur pehle ke saath doosra refresh bhi chal padta hai.

**Purani copy jaldi do, use ek hi baar naya karo, aur refresh ko sirf usi copy ki jagah lene do jiske liye wo nikla tha.**
