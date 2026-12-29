**`Catalogue` aur `CatalogueWalk` classes likho**, taaki program door ke catalogue ko ek ek item karke padh sake, aur sirf zaroori pages maange jaayein.

Catalogue mein alag alag naam alphabetical order mein hain. `Source` interface diya hua hai: `fetch(number)` ek `Page` deta hai. Pehle page ka number 1 hai. `Page` mein `items` (uske naam, order mein), `last` (true jab is page ke baad koi item nahi) aur `version` hai, ek number jo item ke aane ya jaane par badhta hai.

`Catalogue(source)` ka ek method hai, `walk(limit)`: naya `CatalogueWalk` jo zyada se zyada `limit` items deta hai. Kai walks khule ho sakte hain; unme source ke siva kuch saajha nahi. `CatalogueWalk` ke paas hain:

- `peek()`: wo shabd jo `next()` abhi deta, bina aage badhe.
- `next()`: agla item deta hai aur aage badhta hai. `limit` items mil chuke hon ya catalogue mein aur na ho to `end` deta hai, aur `changed` neeche bataye anusaar.
- `resume()`: badlaav ke baad aage chalta hai.

**Page kab maanga jaata hai.** `walk` aur `resume` kuch nahi maangte. `peek` aur `next` agla page tabhi maangte hain jab ab tak padhe pages mein dene ko koi item na bacha ho, `limit` poori na hui ho, aur aakhri padha page `last` na ho. Koi page jaldi ya do baar nahi maanga jaata.

**Badlaav.** Walk ka pehla padha page uska version tay karta hai. Baad ke kisi page ka version alag ho to walk usme se kuch nahi deta. Tab se `peek` aur `next` `changed` dete hain aur kuch nahi maangte. Badlaav se pehle padhe pages ke items phir bhi milte hain; walk ko badlaav sirf page se pata chalta hai.

Walk is haalat mein na ho to `resume()` false deta hai aur kuch nahi karta. Warna true deta hai, aur walk phir page 1 se padhna shuru karta hai, jiska version ab ginta hai. Wo har us naam ko chhod deta hai jo alphabetical order mein uske diye aakhri item ke baad nahi aata. `limit` `walk` ke baad ke saare items ginti hai.
