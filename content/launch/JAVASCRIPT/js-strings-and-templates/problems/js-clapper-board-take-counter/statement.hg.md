Film set par board un templates se bharta hai jo program mein alag alag jagah likhe hain. Har jagah ka **apna** take number hai. Board par backslashes **jaise program mein type hue** waise hi chhapte hain: `\n` do characters hi rehta hai.

**Tag function `slate` likho jo `take k | text` return kare.**

- `k` batata hai ki program ki is **jagah** (code ke is template literal) ne `slate` ko kitni baar bulaya, is call ko milakar. Bilkul same text wali do jagahein alag alag gini jaati hain.
- `text` mein literal hisse bilkul source code mein likhe jaise hote hain (backslashes ka matlab nahi nikala jaata), aur values unke beech jaise hain waise.

Program mein ye chhe jagahein hain aur har query par ek chalti hai:

| place | template |
|---|---|
| 1 | ``slate`scene ${a} shot ${b}` `` |
| 2 | ``slate`scene ${a} shot ${b}` `` (doosra camera) |
| 3 | ``slate`C:\reels\new\take_${a}` `` |
| 4 | ``slate`\n marks a new line, ${a}` `` |
| 5 | ``slate`cut!` `` |
| 6 | ``slate`${a}${b}${c}` `` |
