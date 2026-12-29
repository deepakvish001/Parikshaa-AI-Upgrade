Ek text account ko kai offices ke beech har minute barabari se baanto.

Ek district ke offices ek hi account chalate hain, minute mein `limit` texts. School office ne 40,000 exam notices line mein daal diye, aur flood office ki baarah chetavaniyan unke peeche bahut der se gayi.

**Class `Sharer(limit, offices)` likho.** `offices` `{"name": ..., "most": ...}` ki list hai; `most` wo sabse badi ginti hai jitne texts ye office ek minute mein bhej sakta hai.

**`minute(new)`** har minute ke liye ek baar call hota hai. `new` ek dict hai: office ke naam se uske naye texts ki ginti; jo office usme nahi, uske naye texts nahi hain. Jo texts nahi jaate wo agle minute ka intezaar karte hain.

Office do numbers mein se chhota **use kar sakta hai**: uske ruke hue texts, naye milakar, aur uska `most`.

1. Agar `limit` un sab ke liye kaafi hai jo offices use kar sakte hain, to sabko utna milta hai.
2. Warna sabse bada poora number `L` dhoondo jisme `limit` har office ko `L` texts dene ke liye kaafi ho, ya jitna wo use kar sakta hai agar wo kam ho. Wahi do.
3. `limit` ke bache hue texts ek ek karke un offices ko jaate hain jo `L` se zyada use kar sakte hain: pehle us office ko jisne is minute se pehle ke saare minutes mein sabse kam texts bheje; barabar ho to use jo `offices` mein pehle aata hai.

**Ek dict return karo jisme har office ke liye is minute mein jaane wale texts ki ginti ho**, `0` bhi.
