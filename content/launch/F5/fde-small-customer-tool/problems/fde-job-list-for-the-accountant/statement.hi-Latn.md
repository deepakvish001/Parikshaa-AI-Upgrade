**`server.js` me `GET /cards.csv` theek karo**, jo job cards download karta hai, taaki spreadsheet program har cell waisa hi dikhaye jaisa hamare register me hai.

Ek service network ke accountant `Download Indore` ki file kholte hain. Ek Hindi naam ajeeb signs ki line hai, kuch lines me ek column zyada hai, aur customer `=1+1` ki jagah `2` dikhta hai. Agli baar aisa text ek formula ho sakta hai jo unki sheet kahin aur bhej de.

Columns aur cards ka kram waisa hi rahega.

- `?city=Indore` sirf us city ke cards deta hai; `city` na ho to sab. Jis city ka koi card nahi, uske liye sirf headings wali line.
- Headers: `Content-Type: text/csv; charset=utf-8` aur `Content-Disposition: attachment; filename="cards.csv"`.
- File `\uFEFF` sign se shuru hoti hai, jisse spreadsheet program UTF-8 pehchaante hain. Har line, aakhri bhi, `\r\n` par khatam hoti hai.
- **Amount** rupees me do decimals ke saath: `345000` paise `3450.00` hai, refund `-450.50` hai. Ye number hi rehta hai.
- **Baaki har column text hai.** Text agar `=`, `+`, `-`, `@` ya tab se shuru ho, to uske aage `'` lagao.
- Jis cell me comma, `"` ya line break ho wo double quotes me aata hai, aur andar ka har `"` do baar likha jaata hai. Baaki cells me quotes nahi.

JC-2204 ki line ye hai:

```
JC-2204,2026-12-03,Indore,Salim Qureshi,9893077001,"'- wiper blades, front",-450.50
```

Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
