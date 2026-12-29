Ek line ke address ko street, city, state aur PIN mein todo, aur dekho ki uski city uske PIN se mel khaati hai ya nahi.

Dawa dukaanein van company ko `Plot 110045, M.G. Road, Jaipur - 302 001, Rajasthan` jaise address bhejti hain. PIN ke ek galat digit se parcel doosri city chala gaya.

**`split_address(line, book)` likho.** `book` PIN ke pehle teen digits ko city aur state se jodta hai: `"302": {"city": "Jaipur", "state": "Rajasthan"}`. Milaate waqt bade letters se kabhi fark nahi padta.

1. PIN chhe digits ka hota hai, pehla `0` nahi, shaayad teesre ke baad ek space, aur kabhi digits ki lambi line ka hissa nahi. Kai hon, to **aakhri** wala lo.
2. Uski jagah ek comma rakho. Theek uske pehle `PIN`, `PINCODE` ya `PIN code` (andar ek ya zyaada spaces) word ho, beech mein sirf spaces, `:`, `-` ya `.` ke saath, to wo word bhi hatao.
3. Line ko commas par kaato. Har part mein kai spaces ko ek karo, aur dono siron se spaces, `-`, `:` aur `.` kaato. Khaali parts chhod do.
4. `city` aur `state` book se aate hain. PIN na ho, ya book mein na ho, to dono `None` hain.
5. Wo aakhri part hatao jo city ke barabar hai, phir wo aakhri part jo state ke barabar hai.

**Ek dict return karo jisme `street`, `city`, `state`, `pin` aur `agrees` hon.** `street` saare bache hue parts hain, comma aur space se jode hue. `pin` chhe digits hain ya `None`. Step 5 mein city wala part mila to `agrees` `True` hai, warna `False`.
