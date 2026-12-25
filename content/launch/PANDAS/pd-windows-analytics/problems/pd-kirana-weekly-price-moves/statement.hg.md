Ek shop app ko sales reports ek ek karke milti hain. Har report batati hai ki kaunsi shop ne kitne rupaye ki sale ki. Alag shops ki reports mili hui hain, par time ke order mein aati hain.

**`shop_moves(df)` likho.** `df` mein columns `shop` aur `amount` hain. Har input row ke liye ek row wala DataFrame usi order mein return karo, in columns ke saath:

- `change`: ye `amount` minus **usi shop** ka pichhla `amount`.
- `pct`: wahi badlaav pichhle amount ke percent mein, `(amount / previous - 1) * 100`.
- `total`: us shop ke pehle report se is report tak ke amounts ka sum.

Shop ki pehli report ke liye `change` aur `pct` missing (NaN) hain. Program `change` ko poore number, `pct` ko 4 decimals, `total` ko poore number ki tarah, aur missing value ko `NaN` print karta hai.
