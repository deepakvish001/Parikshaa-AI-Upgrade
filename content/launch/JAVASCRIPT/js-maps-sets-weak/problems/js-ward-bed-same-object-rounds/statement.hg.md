Hospital ek bed ko do numbers se pehchanta hai: ward aur bed number. Har din beds ki ek morning list aur ek night list banti hai, **bed objects** ke `Set` ke roop mein. `Set` objects ko contents se nahi, identity se compare karta hai, isliye same bed hamesha bilkul wahi object hona chahiye.

**Class `BedBook` likho**:

- `bed(ward, no)`: ek frozen object `{ ward, no }` return karta hai. Same do numbers ke liye har baar, har din, **wahi object** dena hai; alag numbers ke liye alag object.
- `compare(morning, night)`: bed objects ke do `Set` leta hai aur bed objects ke teen arrays ka array return karta hai: dono mein maujood beds (`morning` ke order mein), sirf `morning` wale (uske order mein), aur sirf `night` wale (uske order mein).

Program sets tumhare `bed` method se banata hai. Har din ke baad wo ye bhi print karta hai ki ab tak use tumse kitne alag bed objects mile hain.
