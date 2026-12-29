Har sales report ko usi shop ki pehle wali reports se compare karo.

**`shop_moves(df)` likho.** `df` me columns `shop` aur `amount` (sale ke rupaye) hain. Alag shops ki rows mili hui hain, par time ke order me hain.

Har input row ke liye ek row wala **DataFrame return karo**, usi order me, in columns ke saath:

- `change`: ye `amount` minus **usi shop** ka pichhla `amount`.
- `pct`: wahi badlaav pichhle amount ke percent me, `(amount / previous - 1) * 100`.
- `total`: us shop ke pehle report se is report tak ke amounts ka sum.

Shop ki pehli report ke liye `change` aur `pct` missing (NaN) hain. Program `change` ko poore number, `pct` ko 4 decimals, `total` ko poore number ki tarah, aur missing value ko `NaN` print karta hai.
