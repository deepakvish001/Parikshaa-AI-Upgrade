**`Draft`, `SealedCopy` aur `LiveView` classes ko theek karo, aur `Shelf` likho**, taaki jo paper sirf padha ja sakta hai wo kabhi likhe jaane ka dikhawa na kare.

Do interfaces diye hue hain:

- `Readable` mein `lines()` hai: pehli se aakhri tak saari lines, ek **nayi list** mein jo caller ki hai. Caller us list ko badal sakta hai, aur usse koi paper nahi badalta.
- `Writable` wo `Readable` hai jisme ye bhi hain:
  - `add(line)`: ant mein ek line jodta hai.
  - `replace(number, line)`: us number ki line badalta hai, ginti `1` se, aur true return karta hai. Aisi line na ho to false return karta hai aur kuch nahi badalta.

Tumhari classes:

- `Draft()` `Writable` hai aur bina lines ke shuru hota hai.
- `SealedCopy(source)` wo lines rakhta hai jo `source` mein is waqt hain, hamesha ke liye.
- `LiveView(source)` har baar poochhne par wo lines dikhata hai jo `source` mein ab hain.
- `Shelf()` mein `add(name, paper)` aur `withWord(word)` hain. `withWord` un papers ke naam return karta hai jinki kisi line mein `word` poora shabd ban kar aata hai, jodne ke kram mein.

`source` aur `paper` koi bhi `Readable` ho sakta hai, doosri copy, doosra view ya program ki apni class `Notice` bhi. `SealedCopy` aur `LiveView` **`Writable` nahi hone chahiye**.

Tumhare hisse mein purana code hai, jisme dono `Draft` ke child hain aur likhne par exception phenkte hain. Program har `Writable` par likhne deta hai aur koi exception phenke to `broken` print karta hai.

Python mein method ka naam `with_word` hai.
