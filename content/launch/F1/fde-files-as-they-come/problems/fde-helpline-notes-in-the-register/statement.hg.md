Aisi CSV file padho jiske cells mein commas, quotes aur line breaks ho sakte hain, aur batao ki har record kis line par shuru hota hai.

Dairy cooperative ki helpline apne notes is register mein likhti hai. Galat row ko editor mein theek karne ke liye operator ko uska **line number** chahiye.

```
no,note,state
41,"ice late, milk warm
called twice",open
42,"she said ""sour""",closed
```

**`read_register(text)` likho.**

- Commas cells ko alag karte hain. Line ka ant, `\n` ya `\r\n`, record khatam karta hai.
- Cell ka **sabse pehla** character `"` ho to cell quoted hai aur apne band karne wale `"` tak chalta hai. Uske andar commas aur line ke ant cell ka hissa hain, aur `""` ek `"` ke liye hai. Band karne wale `"` ke baad comma, line ka ant ya file ka ant aata hai.
- Kisi aur jagah ka `"` saada character hai, jaise `6" pipe` mein.
- Cell ke spaces aur line ke ant jaise aaye waise rakho.
- Quoted cell ke bahar khaali line record nahi hai. Aakhri record bina line ke ant ke khatam ho sakta hai.

**`(records, open_line)` return karo:**

- `records`: jodiyan `(line, cells)`, record ke shuru hone ki line ka number aur uske cells ki list. Pehli line ka number 1 hai, khaali lines bhi gini jaati hain.
- `open_line`: `None`. Par band karne wala `"` na ho to cell baaki file nigal jaata hai: tab wo record `records` mein **nahi** hota, aur `open_line` us kholne wale `"` ki line hai.
