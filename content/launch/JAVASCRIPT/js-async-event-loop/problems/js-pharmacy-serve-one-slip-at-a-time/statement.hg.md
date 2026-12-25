Hospital ki pharmacy apna stock ek slow register mein rakhti hai. Queue mein `n` parchiyan hain, aur har ek kisi ek medicine ki `qty` strips maangti hai.

**`async function serveQueue(slips, store)` likho.** `slips` ek array hai `{ med, qty }` ka. Register ke do async calls hain:

- `store.read(med)` bachi hui strips deta hai.
- `store.write(med, left)` nayi ginti save karta hai.

Parchiyon ko queue ke order mein serve karo. Parchi tabhi serve hoti hai jab kam se kam `qty` strips bachi hon; tab kam wali ginti save karo. Warna ginti nahi badalti. Har parchi ke liye `true` (serve hui) ya `false` wala array return karo. Jab function resolve ho, tab tak har write poori ho chuki honi chahiye.

Function ke aas paas ka program likha hua hai. **Baad** mein shuru hui call, ab tak wait kar rahi call se **pehle** khatam ho sakti hai.
