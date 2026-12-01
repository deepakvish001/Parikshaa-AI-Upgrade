Mysuru ke ek college ki library me `s` **return shelves** hain, 1 se `s` tak numbered. Har kitaab ka ek **barcode** hai, `10^12` tak ka ek poora number. Jab koi student kitaab lautata hai, to kitaab kisi shelf ke **aakhir** me jaati hai. Jab librarian Mr. Gowda koi shelf khaali karte hain, to wo hamesha aakhir wali kitaab uthate hain, jo **sabse baad** me rakhi gayi.

Tumhe `q` queries milti hain, ek ke baad ek. Har query in teeno me se ek hai:

- `add i x`: kitaab `x` shelf `i` ke aakhir me rakhi jaati hai. Kuch print nahi hota.
- `take i`: shelf `i` ki aakhri kitaab uthayi jaati hai. **Uska barcode print karo.** Agar shelf `i` par koi kitaab nahi hai, to iski jagah `EMPTY` print karo, aur kuch nahi badalta.
- `count i`: **print karo ki** shelf `i` par abhi **kitni kitaabein** hain.

**Har `take` aur `count` query ka jawab kram se do, har line me ek jawab.**

Shuru me har shelf khaali hai. Koi shelf poore samay khaali reh sakti hai, aur ek hi barcode alag-alag shelves par aa sakta hai.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum likhte ho.
