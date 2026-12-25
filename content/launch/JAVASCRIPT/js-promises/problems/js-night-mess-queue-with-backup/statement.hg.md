Raat ko mess students ki line ko khana deta hai. Har student ko pehle counter par serve karte hain; tiffin room backup hai.

**Function `serveQueue(rolls, counter, tiffin)` likho.** `counter(roll)` aur `tiffin(roll)` promises return karte hain. Har ek ya to price ke saath fulfil hota hai, ya aise `Error` ke saath reject hota hai jiska ek `code` hai.

- Students ko **ek ek karke** serve karo, `rolls` ke order mein. Jab tak ek call pending hai, doosri mat karo.
- Pehle counter se poochho. Wo code `"empty"` ke saath reject kare to usi student ke liye tiffin room se poochho.
- Tiffin room bhi `"empty"` ke saath reject kare to student ko kuch nahi milta aur line aage badhti hai.
- Koi **doosra code**, kisi bhi jagah se, poora kaam khatam karta hai: aur kuch call mat karo, aur **wahi** error object lekar reject karo.

Har student ki ek string ke saath fulfil karo: `"roll counter price"`, `"roll tiffin price"` ya `"roll none 0"`.
