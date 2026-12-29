Hafte bhar ke wazan wale messages se pay sheet banao, aur jo line use nahi ho saki uski list do. **`pay_sheet(workers, rates, lines)` likho.**

Mr. Selvan ka tea estate patti todne walon ko wazan se paisa deta hai. Field writers har tokri ki ek line bhejte hain: `T-07, hill, 12.5`.

- `workers`: code se naam ka dict, code capital me.
- `rates`: field se **ek kilogram** ke paise (paisa me) ka dict, field chhote letters me.
- `lines`: texts ki list.

**Achhi line**

1. Commas ke beech theek teen hisse: code, field, kilogram me wazan. Hisse ke aas-paas ke spaces ka koi matlab nahi.
2. Code aur field chhote ya bade letters me ho sakte hain: `t-07` hi `T-07` hai, `Hill` hi `hill`.
3. Wazan digits hai, aur unke baad ek point aur **theek ek** digit aur ho sakta hai: `12` ya `12.5`.

**Do lists wala dict return karo**

- `pay`: achhi line wale har worker ka ek dict, code ke order me: `code`, `name`, `kg` (poora wazan text me, point ke baad ek digit, jaise `"31.0"`) aur `paise`. Pehle worker ki saari tokriyan jodo, aur **sirf us total ko** poore paisa tak round karo, aadha paisa upar.
- `left_out`: baaki har line ka ek dict, `lines` ke order me: `line` (uska number, pehli line 1 hai) aur `why`, inme se jo pehle lage: `unreadable` (teen hisse nahi, ya wazan aisa nahi), `no such worker`, `no such field`.
