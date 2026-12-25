## Samasya

**Private naam chhupaayein aur view se inherit karne wali passbooks bhi sahi chalein, kaise?**

```text
Input                   Output
1000 5 4321 1 7         50
read 0 interest         ok
write 1 principal 200   10
read 1 interest         1000
read 0 principal        -
read 1 _pin             no
has 0 _pin              principal rate interest deposit
keys 0
```

Passbook 1 par `principal` likhna `set` trap tak passbook ko receiver banakar pahunchta hai, to passbook ko apna field milta hai. Uska `interest` 200 se banta hai, aur scheme mein 1000 rehta hai.

## Samasya samjho

- Passbook view se sirf wahi poochhti hai jo uske paas khud nahi.
- View se mila getter ya setter `this` = passbook ke saath chalna chahiye.

> **Note:** receiver hamesha proxy nahi hota.

## Hal tak pahuncho

### Example 1: passbook ka interest

Scheme mein principal 300 aur rate 10 hai. Passbook `principal` 50 likhti hai. Us par `interest` padhne par apna kuch nahi milta, to `get` trap passbook ko receiver bana kar chalta hai. `Reflect.get(target, "interest", receiver)` getter ko `this` = passbook ke saath call karta hai, jo 50 padhta hai aur view se rate 10. Jawab 5 hai. `target[name]` se 30 aata.

**Kyun ye example?** ek argument chhootne se ye badal jaata hai ki kiska paisa gina gaya.

### Brute force

Public fields ko naye object mein copy karo. `_pin` chhup jaata hai, par counter ke baad wale deposits copy tak nahi pahunchte, aur getter copy karne par sirf us waqt ki value bachti hai.

### Optimal

Paanch traps paanch operations sambhaalte hain. `_` se shuru naam ke liye `undefined` ya `false` do, ya `ownKeys` ki list se hata do. Baaki har naam ke liye `Reflect.get`, `set`, `has`, `deleteProperty` ya `ownKeys` call karke uska jawab return karo. `get` aur `set` mein receiver aage do. Phir view ka child kisi bhi object ke child jaisa chalta hai, aur mana hua write mana hi bataya jaata hai.

## Code likho

Input padho, `counterView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: receiver ke bina `Reflect.set(target, name, value)` call karna; phir ek customer ka deposit sabki scheme badal deta hai.

**`Reflect` se forward karo aur receiver saath do.**
