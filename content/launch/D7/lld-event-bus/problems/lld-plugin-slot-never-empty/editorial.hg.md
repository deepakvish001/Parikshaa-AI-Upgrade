## Samasya

**"Koi plug-in nahi" ko ek aam plug-in bana do, taaki till ke paas kaam ka ek hi tareeka ho.**

```text
Input          Output
6              none
off rakhi 20   rakhi 80
till           80
sell 1 100     rakhi 0
sell 1 15      0
who            rakhi
takings 1      80
```

100 par 20 kam hote hain, aur 15 par sirf 15 hi kam ho sakte hain, isliye takings 80 hai.

## Samasya samjho

- "Kuch nahi" ka matlab sawaal par tika hai: daam ke liye wahi daam, 0 nahi.
- `null` slot par dastak de sakta hai, par us se aage kabhi nahi jaata.
- Jo nikala wo caller ko jaata hai, aur andar kuch asli bacha rehta hai.

> **Note:** Ise null object kehte hain: jahan kuch nahi hota wahan ye khada hota hai aur tameez se jawab deta hai.

## Hal tak pahuncho

### Example 1: ek din ke offer wala stall

Offer daam aadha karta hai aur apni pehli bikri par khatam hota hai. 60 par till offer ko variable mein rakhta hai, 30 paata hai aur offer ko 30 batata hai, jabki slot mein ab `none` hai. Agle 60 poore diye jaate hain.

**Kyun ye example?** Plug-in bikri ke beech mein badalta hai, aur wahin slot ko doosri baar dekhna galat padta hai.

### Brute force

Slot ko `null` rehne do aur har istemal se pehle check karo. Aaj teen check, aur `Plugin` ke har naye method par ek aur. Jo chhoot gaya wo dukaan mein crash karta hai, usi din jab offer nahi hota.

### Optimal

`NoPlugin` mein "none" ka vyavhaar hai, `Slot` vaada karta hai ki kuch na kuch hamesha hai, aur `take` bas `put(null)` hai, isliye vaada ek hi jagah nibhta hai. `Till` slot ko rakhta hai, plug-in ko nahi, aur har bikri mein ek baar dekhta hai.

```text
   Till  ------->  Slot  ------------->  «interface»
  sell       many  put, take    always     Plugin
  takings    to 1  current      one      name, change, told
                                          ^     ^     ^
                                          |     |     |
                                  NoPlugin     Off   Half
                                  "none"       (the program's)
```

## Code likho

Ek `Slot` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(tills) hai.

Aam galti: Khaali plug-in ke `change` se 0 return karna, kyunki 0 "kuch nahi" jaisa lagta hai. Tab bina offer ka saamaan muft ho jaata hai.

**"Kuch nahi" ko apni class do, aur saare if gaayab ho jaate hain.**
