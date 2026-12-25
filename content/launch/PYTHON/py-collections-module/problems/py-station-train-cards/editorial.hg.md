## Samasya

**Named fields wala chhota record kaise banayein jo purane versions ko safe rakhe?**

```text
Input     Output
2 5       95 2 10
120 1 0   95 2 10
95 2 10   120 1 0
W
K 1
D 1 10
W
O
```

Train 95 10 minute late hai aur sabse kharab hai. Delay se train 120 bhi 10 ho jaati hai, aur chhota number jeetta hai. 120 ka rakha hua card delay se pehle liya gaya tha, isliye 0 dikhata hai.

## Samasya samjho

- `K` card object ko hi rakhta hai, copy nahi.
- Driver fields ko naam se aur position se padhta hai aur unpack karta hai.
- Barabar delay par chhota number jeetta hai.

> **Note:** badlaav naya card wapas de, aur driver use list mein rakhta hai.

## Hal tak pahuncho

### Example 1: rakha hua card aur baad ka badlaav

Card (30, 4, 6) lo. Use rakh lo, phir 5 se delay karo. `delay` (30, 4, 11) return karta hai, aur list mein ab wahi hai. Rakha hua naam ab bhi (30, 4, 6) ko dikhata hai. Naye card ko platform 2 par bhejne se (30, 2, 11) milta hai. Delay saath aata hai, kyunki sirf platform badla.

**Kyun ye example?** dono badlaav aur purana card saath saath dikhte hain.

### Brute force

Sade tuples bhi chalte hain, par tab `t[2]` likhna padta hai aur yaad rakhna padta hai ki position 2 kya hai, aur har badlaav mein teeno items haath se banane padte hain.

### Optimal

`namedtuple("Train", "number platform late")` ek chhoti tuple class banata hai. Uski fields naam se ya index se padhi ja sakti hain, wo aam tuple ki tarah unpack hota hai, aur badla nahi ja sakta. `_replace` kuch fields badal kar copy deta hai. `worst` `(-late, number)` ka minimum leta hai, to zyada delay pehle aata hai aur phir chhota number.

## Code likho

Ek `Train` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: aam class banakar usmein minute jodna, jisse kisi aur ka rakha hua card bhi badal jaata hai.

**Named tuple bharose wala record hai: badalne ke bajaye naya banao.**
