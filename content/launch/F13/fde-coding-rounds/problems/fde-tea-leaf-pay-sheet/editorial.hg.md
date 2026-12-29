## Samasya

**Ek hafte ki text lines se har worker ki ek pay row banao, aur har wo line batao jo use nahi hui.**

```text
Input
1
{"workers": {"T-07": "Kanmani", "T-12": "Ponni"}, "rates": {"hill": 904, "river": 850}, "lines": ["T-07, hill, 12.5", "T-12, river, 20", "T-07, river, 8", "T-12, river, 3.4, 1"]}

Output
{"left_out": [{"line": 4, "why": "unreadable"}], "pay": [{"code": "T-07", "kg": "20.5", "name": "Kanmani", "paise": 18100}, {"code": "T-12", "kg": "20.0", "name": "Ponni", "paise": 17000}]}
```

Kanmani ki do tokriyan 11300 aur 6800 paisa ki hain, kul 18100. Ponni ke 20 kg ke 17000 hain. Chaar hisson wali line ka andaaza nahi lagaya jaata; wo list mein jaati hai.

## Samasya samjho

- Wazan naam se pehle check hota hai, isliye na padhi jaane wali line `unreadable` hai, chahe kisi ne bhi likhi ho.
- `kg` text hai: sheet mein `31.0` dikhta hai, `31` nahi.
- Ek bhi achhi line ho to worker aa jaata hai, chahe wo 0 kg ki ho.

> **Note:** Mr. Selvan pehle `left_out` padhte hain. Saturday ko chaar lines poochhna behtar hai, Monday ko darwaaze par chaar log aane se.

## Hal tak pahuncho

### Example 1: 5 paisa per kilogram par 0.5 kg ki do tokriyan

Har tokri 5 dasve hisse hai, guna 5 yaani paisa ke 25 dasve hisse. Dono milkar 50, yaani theek 5 paisa. Alag alag round karo to har 2.5 ka 3 banta hai, aur sheet 6 bolti hai.

**Kyun ye example?** Ek hi line mein dikhta hai ki round karne ki jagah kyun matter karti hai.

### Brute force

Lines ko achhi aur kharaab mein baanto, phir har worker ke liye saari achhi lines dobara dekho. Sahi hai, par 40 workers aur 200 lines mein hi 8000 baar dekhna padta hai.

### Optimal

Har line ek baar padho. Ya to number aur wajah ke saath likh lo, ya uske dasve hisse aur dasve hisse guna rate worker ke do totals mein jodo. Ant mein code se sort karo, wazan likho, aur paise ko 10 se divide karo, half up.

## Code likho

Input padho, `pay_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + w log w) for n lines and w workers hai aur extra space O(n + w) hai.

Aam galti: Float aur `round` use karna. Python mein `round(2.5)` 2 hai, aur 0.1 kilogram ka exact float hota hi nahi.

**Padho, jodi milao, jodo, ek baar round karo, aur jo bacha wo batao.**
