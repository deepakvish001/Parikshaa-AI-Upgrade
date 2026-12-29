`n` exhibits hain, aur note `u v d` kehta hai ki exhibit `v`, exhibit `u` ke `d` saal baad bana (negative `d` matlab pehle). `q` lines process karo:

- `+ u v d`: naya note lagao. Lage hue notes `+` lines ke kram me `1, 2, 3, ...` number paate hain.
- `- j`: note number `j` utaaro. Us waqt wo board par hota hai.
- `? u v`: do exhibits ke baare me poochho, sirf abhi board par lage notes se.

Do exhibits **ek bundle** me hain agar board ke notes ki chain unhe jodti hai, kisi bhi disha me; exhibit khud ke saath hamesha ek bundle me hai. Bundle **clash** karta hai agar saalon ki koi bhi choice uske saare notes ko ek saath sach nahi bana sakti.

**Har `?` line ke liye `unknown` print karo agar `u` aur `v` ek bundle me nahi, `clash` agar unka bundle clash karta hai, warna `v` ke saal me se `u` ka saal ghata kar.** Doosre bundle ke clash se kuch nahi badalta.

Function `dateNotes(n, lines)` likho (Python aur C me: `date_notes`) jo `?` lines ke jawab lautaye.
