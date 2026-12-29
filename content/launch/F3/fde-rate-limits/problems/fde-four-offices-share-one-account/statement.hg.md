Ek district ka text service mein ek hi account hai, minute mein `limit` texts, aur kai offices use chalate hain. Mangalvaar ko school office ne 40,000 exam notices line mein daal diye. Flood office ki baarah chetavaniyan unke peeche khadi rahi aur bahut der se gayi. Flood officer kehte hain: "Paise to hum school jitne hi dete hain." Tum sabke saath ek fair rule tay karte ho.

**Class `Sharer(limit, offices)` likho.** `offices` `{"name": ..., "most": ...}` ki list hai; `most` us office ke texts ki sabse badi ginti hai jo wo ek minute mein bhej sakta hai.

**`minute(new)`** har minute ke liye ek baar call hota hai. `new` ek dict hai: office ke naam se uske naye texts ki ginti; jo office usme nahi, uske naye texts nahi hain. Jo texts ek minute mein nahi jaate wo agle ka intezaar karte hain. Ek dict return karo jisme **har** office ke liye is minute mein jaane wale texts ki ginti ho, `0` bhi.

Office do numbers mein se chhota **use kar sakta hai**: uske ruke hue texts, naye milakar, aur uska `most`. District ka rule:

1. Agar `limit` un sab ke liye kaafi hai jo offices use kar sakte hain, to sabko utna milta hai.
2. Warna sabse bada poora number `L` dhoondo jisme `limit` har office ko `L` texts dene ke liye kaafi ho, ya jitna wo use kar sakta hai agar wo kam ho. Wahi do.
3. `limit` ke kuch texts ab bach sakte hain. Wo ek ek karke un offices ko jaate hain jo `L` se zyada use kar sakte hain: pehle us office ko jisne is minute se pehle ke saare minutes mein sabse kam texts bheje; barabar ho to use jo `offices` mein pehle aata hai.
