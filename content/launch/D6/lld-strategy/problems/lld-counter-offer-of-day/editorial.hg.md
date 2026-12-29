## Samasya

**Counter ko chalte chalte apne daam ka niyam badalne do.**

```text
Input          Output
5              170
flat 1 30      170
bill 1 200     86
earned 1
percent 1 10
bill 1 95
```

Pehla bill 30 kam karke bana aur 170 aaya. Doosra 10 % kam karke bana aur 86 aaya. Har bill apne waqt ka offer istemal karta hai.

## Samasya samjho

- `Offer` ek vaada hai: jiske paas `priceAfter` hai, wo counter par chal sakta hai.
- Offer ek counter object ka hai, class ka nahi, isliye do counter alag ho sakte hain.
- Jo diya ja chuka wo diya ja chuka: `earned` jawab jodta hai, unhe dobara nahi nikalta.

> **Note:** Isi ko strategy pattern kehte hain: kaam ek, karne ke tareeke kai, aur tareeka ek object hai jise badla ja sakta hai.

## Hal tak pahuncho

### Example 1: juice ki dukaan, chaar baje se pehle aur baad

Chaar baje tak koi offer nahi, aur 40 ka glass 40 ka hai. Chaar baje dukaan 15 flat kam karti hai, aur wahi glass 25 ka ho jaata hai. Dukaan ne 65 kamaaye.

**Kyun ye example?** Jod dikhata hai ki badlaav ke baad bhi pehle glass ka purana daam rehta hai.

### Brute force

`Counter` mein offer ki kism ek word ki tarah rakho aur har kism ka `if` likho. Teen kism par sahi hai. Chauthi kism aayi to `Counter` phir kholna padega, aur program ka `HalfAbove` kabhi samajh nahi aata.

### Optimal

Har niyam `priceAfter` wali ek chhoti class hai. `Counter` ke paas ek field mein unme se bas ek hota hai aur wo total use de deta hai. Isliye counter bill aur kamaai jaanta hai, offer daam jaanta hai, aur ek ko badalne se doosra nahi badalta. Har offer ke liye `Counter` ki subclass se kaam nahi chalega: object chaar baje apni class nahi badal sakta.

```text
   Counter ----------------> «interface»
   setOffer, bill,      1       Offer
   earned                  priceAfter(total)
                            ^    ^    ^    ^
                            |    |    |    |
                      NoOffer    |    |    HalfAbove
                           FlatOff    |    (the program's)
                                PercentOff
```

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: Totals rakhna aur kamaai abhi ke offer se nikalna. Saaf dikhta hai, par offer ka har badlaav purani baat ko badal deta hai.

**Jo niyam program ke chalte hue badalta hai, use object mein rakho aur object badlo.**
