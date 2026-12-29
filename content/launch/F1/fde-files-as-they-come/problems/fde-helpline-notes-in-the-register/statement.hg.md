Dairy cooperative ke members helpline par phone karte hain, aur operator unki baat type karta hai. Register CSV file ban kar aata hai, aur notes mein sab kuch hota hai: commas, quotes, line breaks bhi. Pehle loader ne file ko line ke ant par kaata, aur aadhe notes members ban gaye. Row galat ho to operator file ko editor mein kholti hai, isliye use wahan ka **line number** chahiye.

```
no,note,state
41,"ice late, milk warm
called twice",open
42,"she said ""sour""",closed
```

**`read_register(text)` likho.** `(records, open_line)` return karo. Record ek jodi `(line, cells)` hai: jis line par wo shuru hota hai uska number, jahan file ki pehli line 1 hai, aur uske cells ki list.

- Commas cells ko alag karte hain, line ka ant record khatam karta hai. Line ka ant `\n` ya `\r\n` hai.
- Cell ka **sabse pehla** character `"` ho to cell quoted hai. Wo apne band karne wale `"` tak chalta hai. Uske andar commas aur line ke ant cell ka hissa hain, aur `""` ek `"` ke liye hai. Band karne wale `"` ke baad comma, line ka ant ya file ka ant aata hai.
- Kisi aur jagah ka `"` saada character hai, jaise `6" pipe` mein.
- Cell mein kuch mat badlo: uske spaces rakho, aur uske line ke ant jaise aaye waise rakho.
- Quoted cell ke bahar, jis line par kuch nahi hai wo record nahi hai. Aakhri record bina line ke ant ke khatam ho sakta hai.
- Kabhi operator band karne wala `"` bhool jaata hai, aur cell baaki poori file nigal jaata hai. Wo record `records` mein **nahi** hota. Tab `open_line` us line ka number hai jis par wo kholne wala `"` hai. Warna `open_line` `None` hai.
