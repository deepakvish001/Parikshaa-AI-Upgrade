Wo fasal patches gino jo poori tarah record wali zameen par hain. Do same size ki grid milti hain. `record` me `1` matlab square **record me darj khet** hai. `crop` me `1` matlab square par **fasal ug rahi hai**. `0` matlab nahi.

**Crop patch** un fasal squares ka group hai jo sides se jude hain (upar, neeche, left, right), jitna bada ho sake. Jo squares sirf kone par milte hain wo jude nahi hain.

Patch **clean** hai agar uska **har ek** square `record` me usi jagah `1` ho. **Clean crop patches gino.**

Function `countInside(record, crop)` likho (Python aur C me: `count_inside`) jo ye ginti lautaye. `record` me khet ka aakaar matter nahi karta, bas kaun se squares `1` hain. Agar fasal kahin nahi hai, to `0` lautao.
