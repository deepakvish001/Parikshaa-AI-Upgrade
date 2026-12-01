Input ek **stream** hai: text ka ek lamba tukda jise program shuru se aakhir tak, thoda-thoda padhta hai. Judge program shuru hone se pehle poora test input wahan rakh deta hai.

Ek padhne wali ungli socho jo text par chalti hai. Har read agla tukda leta hai aur ungli ko uske aage le jaata hai. **Ye kabhi peeche nahi jaati.** Galti se doosra number pehle padh liya, to pehle wale ke liye wapas jaane ka koi raasta nahi.

Jaise ye input:

```text
5 8
Asha
```

asal me characters hain `5`, space, `8`, newline, `A`, `s`, `h`, `a`, newline. Spaces aur newlines tukdon ko alag karte hain. Number ya shabd padhte waqt reader aage ke spaces aur newlines chhod deta hai, phir agle space ya newline tak ke characters leta hai.
