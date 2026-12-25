Gaon ke ek officer ke paas ek hi ilaake ke do map hain, dono same size ki grid. Map `record` me `1` ka matlab hai square **record me darj khet** hai. Map `crop` me `1` ka matlab hai is season square par **fasal ug rahi hai**. `0` ka matlab nahi.

**Crop patch** un fasal squares ka group hai jo sides se jude hain (upar, neeche, left, right), jitna bada ho sake. Jo squares sirf kone par milte hain wo jude nahi hain.

Patch **clean** hai agar uska **har ek** square record wala khet bhi ho, yaani `record` me usi jagah `1` ho. **Clean crop patches gino.**

Function `countInside(record, crop)` likho (Python aur C me: `count_inside`) jo ye ginti lautaye. `record` me khet ka aakaar matter nahi karta, bas kaun se squares `1` hain. Agar fasal kahin nahi hai, to `0` lautao.
