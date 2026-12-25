Town museum ki curator ko apne `n` exhibits me se kisi ka bhi banne ka saal nahi pata. Uske paas sirf board par lage notes hain. Note `u v d` kehta hai: exhibit `v`, exhibit `u` ke `d` saal baad bana (negative `d` matlab pehle).

Samay ke saath wo `q` lines par kaam karti hai:

- `+ u v d`: naya note lagati hai. Lage hue notes `+` lines ke kram me `1, 2, 3, ...` number paate hain.
- `- j`: note number `j` utaar leti hai. Us waqt wo board par hota hai.
- `? u v`: do exhibits ke baare me poochti hai, sirf abhi board par lage notes se.

Do exhibits **ek bundle** me hain agar board ke notes ki chain unhe jodti hai, kisi bhi disha me. Exhibit khud ke saath hamesha ek bundle me hai. Bundle **clash** karta hai agar saalon ki koi bhi choice uske saare notes ko ek saath sach nahi bana sakti.

**Har `?` line ke liye `unknown` print karo agar `u` aur `v` ek bundle me nahi, `clash` agar unka bundle clash karta hai, warna `v` ke saal me se `u` ka saal ghata kar.** Doosre bundle ke clash se kuch nahi badalta.

Function `dateNotes(n, lines)` likho (Python aur C me: `date_notes`) jo `?` lines ke jawab lautaye.
