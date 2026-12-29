**Base class `Importer` aur uski kism `PlainImporter` aur `PairImporter` likho**, taaki har import same steps se guzre aur koi kism raaste mein record badal sake, par badalna zaroori na ho.

`Store` interface diya hua hai: `save(record)` aur `close(saved)`.

`Importer(store)` ke teen methods hain:

- `run(rows)` words ki list leta hai. Har row ke liye, kram se:
  1. Wo `parse(row)` call karta hai. Agar khaali text return ho to row kharab hai aur uske saath aage kuch nahi hota.
  2. `parse` ne jo return kiya us par `change(record)` ek baar call karta hai. Agar khaali text return ho to record chhod diya jaata hai.
  3. `change` ne jo return kiya use store ke `save` ko deta hai.

  Aakhri row ke baad wo `close(saved)` ek baar call karta hai aur `saved` return karta hai: **is** run ne kitne records save kiye.
- `parse(row)` khula hai. Har kism ko ise likhna hai.
- `change(record)` hook hai. `Importer` mein wo record ko waisa hi return karta hai, isliye jis kism ko badalna nahi wo kuch nahi likhti.

Dono kism constructor mein store leti hain aur sirf `parse` likhti hain:

- `PlainImporter`: record wahi row hai.
- `PairImporter`: row `key=value` se `key:value` banta hai. Row kharab hai jab tak usme theek ek `=` na ho aur dono taraf kam se kam ek character na ho.

Program ki apni kism bhi hain jo `Importer`, `PlainImporter` aur `PairImporter` ko extend karti hain, kuch apne `change` ke saath. Ek object kai baar run ho sakta hai.
