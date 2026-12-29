`int fee(int cls, int months, int percent, int bus)` likho, aakhri teen ke **default values** ke saath, taaki `fee(cls)`, `fee(cls, months)`, `fee(cls, months, percent)` aur `fee(cls, months, percent, bus)` sab chalein.

- `months` na likha ho: `3` mahine (ek quarter).
- `percent` na likha ho: concession nahi, `0`.
- `bus` na likha ho: `400` rupees mahina. Likha `0` matlab bus nahi.

Ek mahine ki tuition `500 + 45 * cls`. Concession **ek mahine ki tuition** ka `percent` per cent, poore rupee par **neeche** round; bus par kabhi nahi lagta. Fee = `months` guna (tuition minus concession plus bus).

Program har slip ke bhare boxes se `fee` call karta hai, har fee aur phir total print karta hai.
