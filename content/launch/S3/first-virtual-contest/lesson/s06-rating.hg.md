Rating systems detail me alag hain, par idea ek hi hai:

- Round se pehle aapki rating us round me aapki rank ka andaaza lagaati hai.
- Aapki **performance** wo rating hai jis par aapki asli rank hi ummeed wali rank hoti.
- Rating gap ke ek hisse jitna badalti hai: **performance rating se upar to upar, neeche to neeche.** Badlaav ko **delta** kehte hain.

Ek khilauna model, kisi asli site ka formula nahi: delta = (performance − rating) / 4.

| Round | Pehle rating | Performance | Delta | Baad me rating |
|---|---|---|---|---|
| 1 | 1000 | 1160 | +40 | 1040 |
| 2 | 1040 | 1120 | +20 | 1060 |
| 3 | 1060 | 860 | −50 | 1010 |
| 4 | 1010 | 1210 | +50 | 1060 |
| 5 | 1060 | 1180 | +30 | 1090 |
| 6 | 1090 | 1190 | +25 | 1115 |

Round 3 kharab tha: ek galat padhi line aur jaldi ka WA. Phir bhi 6 rounds me rating 115 badhi. 1 delta nahi, 5 se 10 rounds ka trend padho.

**Kyun girti hai:** aapki performance rating se neeche rahi: dheemi shuruaat, overflow wala WA, thaka hua din.
