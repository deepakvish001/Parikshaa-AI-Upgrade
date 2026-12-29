Joseph purane akhbaaron ka photo archive chalata hai. Use ek kitaab ke liye ek zile ke saare photos ki list chahiye. Archive ke jawab ye nahi batate ki kitne pages hain, par har jawab mein doosre pages ke links hote hain.

**`photo_numbers(client, start)` likho.** Ye saare photo numbers ki list return karta hai, jis kram mein wo aate hain; jo number do baar aaye wo do baar rahega. `start` pehle page ka address hai.

`client.get(address)` ek call karta hai aur dict lautata hai:

- `"photos"`: photo numbers ki list. Ye khaali ho sakti hai, beech mein bhi.
- `"links"`: dicts ki list jinmein `rel` aur `href` hain, jaise `{"rel": "next", "href": "/photos?district=Bhind&at=q81"}`. `rel` batata hai ki link kis kaam ka hai: `self`, `first`, `prev`, `next` ya `last`. Ye kisi bhi kram mein aate hain, aur kuch gaayab ho sakte hain. Jab poora result ek hi page mein aa jaaye, to archive kabhi `links` bhejta hi nahi.

Agla page `next` link ke peeche hai. Uska `href` jaisa hai waisa hi use karo; archive un addresses ko mana kar deta hai jo usne nahi banaye. Jab aisa link na ho, ya uska `href` `null` ho, to yahi aakhri page tha.

Function ke aas paas ka program archive ban jaata hai, aur tumhara return kiya hua aur har maanga hua address print karta hai.
