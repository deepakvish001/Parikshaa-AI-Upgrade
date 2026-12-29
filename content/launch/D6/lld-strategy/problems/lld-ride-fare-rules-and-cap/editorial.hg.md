## Samasya

**Har ride ka fare us pehle rule se chuno jo lagta hai, aur cap aur surge ko kisi bhi fare ke around lagne do.**

```text
Input                           Output
9                               usual 70
fare day km 20 10               evening 105
fare late surge day 50          capped
desk day                        evening 100
rule evening late hours 18 23   usual 70
ride 5 20 12 park
ride 5 20 18 park
cap evening 100
ride 5 20 22 park
ride 5 20 23 park
```

Dopahar mein koi rule nahi lagta aur usual fare 70 deta hai. 18 baje evening rule 105 deta hai. Cap use 100 bana deta hai, aur 23 par rule khatam ho chuka hai.

## Samasya samjho

- Condition batati hai ki lagega ya nahi, fare batata hai ki kitna. Dono ek doosre ko nahi jaante.
- `Surge` aur `Capped` khud fares hain aur ek fare rakhte hain, isliye wo kisi ke bhi around lag sakte hain, ek doosre ke bhi.
- Kram do jagah gina jaata hai: rules ke beech, aur surge aur cap ke beech.

> **Note:** Yahan do pattern saath kaam karte hain. Strategies rules se chuni jaati hain, aur decorators unke around lagte hain.

## Hal tak pahuncho

### Example 1: ek auto aur do rules

Fare 10 per km hai. School aur market dono rules wahi istemal karte hain, aur school par 50 ka cap hai. 8 km ke liye school 50 ka hai aur market 80 ka. School par 70 ka doosra cap kuch nahi badalta.

**Kyun ye example?** Ek object wale do rules dikhate hain ki cap kahan rehna chahiye.

### Brute force

Sab kuch `charge` mein likh do: hours, doori, fare ki kism, surge, cap. Jawab utne hi time mein aata hai. Par do fares, teen conditions aur do extras ke saath branches badhti jaati hain, aur program ke `RoundUp` ke liye koi branch hai hi nahi.

### Optimal

Desk condition aur fare ke pairs rakhta hai, kram mein, aur jo pehla pair lage wahi leta hai. `capRule` sirf pair badalta hai: uska fare purane ke around ek naya `Capped` ban jaata hai. Isliye saajha object waisa hi rehta hai, aur do cap matlab do wrapper, jinme chhota tay karta hai. Desk mein kuch bhi ye nahi poochta ki uske paas kaun si kism ka fare hai.

```text
   FareDesk ---- usual -----------> «interface» Fare <-----------+
   addRule, dropRule,               price(ride)                  |
   capRule, charge                   ^      ^                    |
      | 0..*                         |      |                    |
      v                              |      +-- Surge ---- 1 ----+
    rule (name) -- fare ---> Fare    |      +-- Capped --- 1 ----+
      |                              |      +-- RoundUp -- 1 ----+
      +-- condition --+         PerKm, PerMinute  (the program's)
                      v
        «interface» Condition <--- HoursBetween, LongerThan,
        matches(ride)              InArea (the program's)
```

## Code likho

Ek `FareDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) for a ride hai aur extra space O(r) hai.

Aam galti: `Fare` ko cap ka field dena aur use `capRule` mein set karna. Jo rule tumne socha tha wo sahi hai, aur is object wali har doosri jagah chupchaap galat hai.

**Object mein kuch jodna ho to uske around lapeto, use mat badlo jo auron ke paas bhi hai.**
