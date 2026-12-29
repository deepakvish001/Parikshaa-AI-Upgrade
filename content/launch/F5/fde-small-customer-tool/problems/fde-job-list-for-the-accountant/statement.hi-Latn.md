Mr. D'Souza service network ke accounts dekhte hain. Wo `Download Indore` par click karte hain, file apne spreadsheet program me kholte hain aur phone karte hain: ek Hindi naam ajeeb signs ki line ban gaya, kuch lines me ek column zyada hai, aur ek customer ka naam `2` hai. Register me wo customer `=1+1` hai: kisi ne mazaak me likha tha, aur agli baar wo aisa formula ho sakta hai jo unki sheet kahin aur bhej de.

**`server.js` me `GET /cards.csv` theek karo.** Columns aur cards ka kram waisa hi rahega.

- `?city=Indore` sirf us city ke cards deta hai; `city` na ho to sab. Jis city ka koi card nahi, uske liye sirf headings wali line.
- Headers: `Content-Type: text/csv; charset=utf-8` aur `Content-Disposition: attachment; filename="cards.csv"`.
- File `\uFEFF` sign se shuru hoti hai, jisse spreadsheet program UTF-8 pehchaante hain. Har line, aakhri bhi, `\r\n` par khatam hoti hai.
- **Amount** rupees me do decimals ke saath: `345000` paise `3450.00` hai, refund `-450.50` hai. Ye hamara apna number hai aur number hi rehta hai.
- **Baaki har column text hai.** Text agar `=`, `+`, `-`, `@` ya tab se shuru ho, to uske aage `'` lagta hai.
- Jis cell me comma, `"` ya line break ho wo double quotes me aata hai, aur andar ka har `"` do baar likha jaata hai. Baaki cells me quotes nahi.

JC-2204 ki line ye hai:

```
JC-2204,2026-12-03,Indore,Salim Qureshi,9893077001,"'- wiper blades, front",-450.50
```

Server `process.env.PORT` par sunta hai; `express` use kar sakte ho.
