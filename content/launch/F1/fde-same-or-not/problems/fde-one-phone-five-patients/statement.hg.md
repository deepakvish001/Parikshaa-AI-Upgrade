Ek pote ko wo chashma de diya gaya jo uski daadi ke liye bana tha. Opticians ke system ne ek hi phone aur address wale sabko ek card par daal diya tha, aur is shehar mein poora parivaar ek hi phone number deta hai.

Tumhe **ek address** ke saare records milte hain, sab mein phone same hai. Logon ko name aur janm ke saal se alag karo. Pote ka naam aksar dada ka hi hota hai, aur eye camps ne aksar saal nahi likha.

**`people_here(records)` likho.** Record ek dict hai jisme `id`, `name` (text) aur `born` (saal, ya `None` jab kisi ne nahi likha) hain. Names tab same hain jab letters chhote karke, kinaaron ke spaces hatakar aur kai spaces ko ek karke wo barabar hon. Har name ke liye:

- same saal wale records ek insaan hain, alag saal wale records alag log hain;
- agar is name ke **kisi** record mein saal nahi hai, to wo sab ek insaan hain;
- agar is name ke liye theek **ek** saal pata hai, to bina saal wale records usi insaan ke hain;
- agar **do ya zyada** saal pata hain, to koi nahi bata sakta ki bina saal wala record kiska hai. Bina saal wala har record `ask` mein jaata hai.

`{"people": […], "ask": […]}` return karo: `people` ek list hai jisme har insaan ke liye ids ki ek list hai, `ask` ids ki list hai. Kram koi bhi ho; program unhe sort karta hai.
