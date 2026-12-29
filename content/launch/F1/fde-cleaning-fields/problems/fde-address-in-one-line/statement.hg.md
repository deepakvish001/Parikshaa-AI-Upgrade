Dawa dukaanon ki ek chain apni home deliveries ek van company ko deti hai. Van ke form mein chaar khaane hain: street, city, state aur PIN. Dukaanon ke paas sirf ek line hai, jaise `Plot 110045, M.G. Road, Jaipur - 302 001, Rajasthan`. Pichhle hafte Kota ka ek parcel Jaipur chala gaya, kyunki PIN ka ek digit galat tha aur kisi ne nahi dekha ki city kuch aur keh rahi hai.

`book` PIN ke pehle teen digits ko uski city aur state se jodta hai, jaise `"302": {"city": "Jaipur", "state": "Rajasthan"}`.

**`split_address(line, book)` likho.** Ek dict return karo jisme `street`, `city`, `state`, `pin` aur `agrees` hon:

1. PIN chhe digits ka hota hai, pehla `0` nahi, shaayad teesre ke baad ek space. Wo kabhi digits ki lambi line ka hissa nahi hota. Kai hon, to **aakhri** wala PIN hai. `pin` uske chhe digits hain, ya `None`.
2. PIN ki jagah ek comma rakho. Agar theek uske pehle `PIN`, `PINCODE` ya `PIN code` likha hai, beech mein sirf spaces, `:`, `-` ya `.` ke saath, to wo word bhi hat-ta hai. Bade letters se fark nahi padta.
3. Line ko commas par kaato. Har part mein kai spaces ko ek karo, aur dono siron se spaces, `-`, `:` aur `.` hatao. Khaali parts chhod do.
4. `city` aur `state` book se aate hain. PIN na ho, ya book mein na ho, to dono `None` hain.
5. Wo aakhri part hatao jo city ke barabar hai, phir wo aakhri part jo state ke barabar hai. Bade letters se fark nahi padta. Aisa city wala part mila to `agrees` `True` hai, warna `False`.
6. Jo bacha wo `street` hai, comma aur space se joda hua. Aur kuch nahi phenka jaata.
