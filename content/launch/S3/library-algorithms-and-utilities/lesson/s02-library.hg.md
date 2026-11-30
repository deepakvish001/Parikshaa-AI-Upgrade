Library function haath se likhe loop se 3 wajah se behtar hai.

- **Kam code.** `count(v.begin(), v.end(), 6)` 1 line hai; loop 3 lines aur 1 extra variable hai.
- **Kam bugs.** Library ka binary search laakhon programs me chal chuka hai. Aapka, contest me der raat likha hua, hamesha ke liye ghoom sakta hai ya equal values ki line ka galat sira de sakta hai.
- **Saaf iraada.** `max_element` padhne wale ko turant goal bata deta hai.

Zyadatar C++ algorithms ek **range** 2 iterators ke roop me lete hain: `begin` pehle element par, `end` aakhri ke theek baad. Range half-open hai, [begin, end), to uski length `end - begin` hai. Kai functions index nahi, **iterator** lautate hain: index ke liye `v.begin()` ghatao, aur `end` ko "koi nahi" padho.

Library jaadu nahi hai. Har function ki ek cost aur kuch niyam hain, jaise "range sorted honi chahiye". Niyam toda to galat jawab milega, bina kisi error ke.
