Ek API se saare photo numbers jama karo, jiske jawab agle page ka link dete hain.

Ek photo archive ko kitaab ke liye ek zile ke saare photos ki list chahiye. Jawab ye nahi batate ki kitne pages hain.

**`photo_numbers(client, start)` likho.** `start` pehle page ka address hai. `client.get(address)` ek call karta hai aur dict lautata hai:

- `"photos"`: photo numbers ki list. Ye khaali ho sakti hai, beech mein bhi.
- `"links"`: dicts ki list, jaise `{"rel": "next", "href": "/photos?district=Bhind&at=q81"}`. `rel` batata hai ki link kis kaam ka hai: `self`, `first`, `prev`, `next` ya `last`. Ye kisi bhi kram mein aate hain, aur kuch gaayab ho sakte hain. Poora result ek hi page mein aa jaaye, to kabhi `links` hota hi nahi.

Agla page `next` link ke peeche hai. Uska `href` jaisa hai waisa hi use karo; archive un addresses ko mana kar deta hai jo usne nahi banaye. Jab aisa link na ho, ya uska `href` `null` ho, to yahi aakhri page tha.

**Saare photo numbers ki list return karo**, jis kram mein wo aate hain. Jo number do baar aaye wo do baar rahega.
