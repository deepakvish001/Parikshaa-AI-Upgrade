Valparai ka ek tea estate patti todne walon ko wazan ke hisaab se paisa deta hai. Poore hafte field writers ne text message bheje, har tokri ke liye ek line: `T-07, hill, 12.5`. Saturday ko chaar baje manager Mr. Selvan ko pay sheet chahiye, aur har wo line bhi jo usme nahi gayi, kyunki koi na koi poochhega.

**`pay_sheet(workers, rates, lines)` likho.** `workers` code se naam ka dict hai, `rates` field se **ek kilogram** ke paise (paisa mein) ka dict, aur `lines` texts ki list.

Achhi line mein commas ke beech theek teen hisse hote hain: code, field, kilogram mein wazan. Hisse ke aas paas ke spaces ka koi matlab nahi. Code aur field chhote ya bade letters mein ho sakte hain: `t-07` hi `T-07` hai, `Hill` hi `hill`. (`workers` mein saare code capital mein hain, `rates` mein saare field chhote letters mein.) Wazan digits mein likha hota hai, aur unke baad ek point aur **theek ek** digit aur ho sakta hai: `12` ya `12.5`.

Do lists wala dict return karo:

- `pay`: har us worker ke liye ek dict jiski kam se kam ek achhi line hai, code ke order mein: `code`, `name`, `kg` (poora wazan text mein, point ke baad ek digit, jaise `"31.0"`) aur `paise`. Pehle worker ki saari tokriyan jodo, aur **sirf us total ko** poore paisa tak round karo, aadha paisa upar.
- `left_out`: baaki har line ke liye ek dict, `lines` ke order mein: `line` (uska number, pehli line 1 hai) aur `why`. Isi order mein check karo aur jo pehle lage wahi lo: `unreadable` (teen hisse nahi, ya wazan aisa nahi), `no such worker`, `no such field`.
