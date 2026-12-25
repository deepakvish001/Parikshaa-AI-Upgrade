School office slips se fees nikaalta hai. Slip par class hamesha hoti hai, aur parents kisi bhi box ke baad likhna rok sakte hain.

**Function likho** `int fee(int cls, int months, int percent, int bus)` aur aakhri teen ko **default values** do, taaki `fee(cls)`, `fee(cls, months)`, `fee(cls, months, percent)` aur `fee(cls, months, percent, bus)` sab chalein:

- `months` nahi likha: ek quarter, `3` mahine.
- `percent` nahi likha: koi concession nahi, `0`.
- `bus` nahi likha: aam bus charge, `400` rupaye mahina. Likha hua `0` matlab bus nahi.

Ek mahine ki tuition `500 + 45 * cls` hai. Concession **ek mahine ki tuition** ka `percent` per cent hai, poore rupaye tak **neeche** round kiya hua. Ye bus par kabhi nahi lagta. Fee hai `months` guna (tuition minus concession plus bus).

Function ke aas paas ka program har slip padhta hai, sirf bhare hue boxes ke saath `fee` call karta hai, har fee print karta hai aur phir total.
