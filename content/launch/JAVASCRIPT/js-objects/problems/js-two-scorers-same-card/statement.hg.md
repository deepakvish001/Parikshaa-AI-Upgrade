Do scorers ek hi cricket match ka card nested objects aur arrays mein likhte hain. Wo kisi bhi order mein bharte hain, aur har ek apne liye private notes bhi likhta hai.

**Function `sameCard(a, b)` likho** jo `true` lautaye agar dono values ka matlab ek hi card hai, warna `false`.
- Numbers, strings, booleans, `null` aur `undefined` tabhi barabar hain jab `===` haan kahe.
- Do arrays tab barabar hain jab length same ho aur har index par values barabar hon.
- Do objects tab barabar hain jab keys ka set same ho aur har key ki values barabar hon. Keys ka order matter nahi karta.
- `_` se shuru hone wali key private note hai. Use har depth par ignore karo.
- Jo key `undefined` value ke saath maujood hai wo gayab key ke barabar **nahi** hai.
- Array, object aur `null` kabhi ek doosre ke barabar nahi hote.

Function ke aas paas ka program likha hua hai. Wo cards padhta hai, har `"?"` string ko `undefined` banata hai aur tumhara function call karta hai.
