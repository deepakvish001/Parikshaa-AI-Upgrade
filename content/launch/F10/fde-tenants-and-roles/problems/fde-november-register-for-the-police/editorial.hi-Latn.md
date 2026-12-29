## Idea

Export kai haathon se guzarta hai: filter, join, rakhi hui file, file ka naam. Tenant inme se kahin bhi chhoot sakta hai, aur export me ye sabse bura hai, kyunki file ghar se bahar jaati hai. Isliye `society` aakhir me lagne wala filter nahi hai. Wo **har key** ka hissa hai: rows ki, join ki aur rakhi hui file ki.

## Ek-ek kadam

**1. Rows.** Mahine ke saath `v.society === society`. Mahina `in` ke pehle saat akshar hain, kyunki saare time Indian time me likhe hain. `new Date(...)` UTC deta, aur 1 December, 01:00 ka visit November me chala jaata.

**2. Join.** `flats()` me har society ka ek A-101 hai. Sirf flat number se bana `Map` aakhri wale ko rakhta hai, aur Tulip ka visitor kisi aur owner ke naam lag jaata hai. Pehle table filter hoti hai; uske baad hi flat number unique hai.

**3. Rakhi hui file.** Shikayat yahin se aayi: `visits-2026-11.csv` naam se jo society pehle maange, wo sabke liye file bhar deti hai. Naam me society ho to har ek ki apni file hai. Ye har cache par laagu hai: *jo jawab me hai, wo key me hona chahiye*.

**4. Chalta hua mahina.** Uski sheet sirf isi pal sahi hai, isliye rakhi nahi jaati.

**5. Fields.** Bina quotes ke `Joshi, Kavita` do columns ban jaata hai, aur uske baad ka har column galat.

## Aam galtiyan

- **Filter theek karke ek hi society se test karna.** Rakhi hui file ki galti tabhi dikhti hai jab doosri society maange.
- **Purani rakhi files chhod dena.** Is repair ke baad purana naam kabhi nahi padha jaata; customer ke yahan un files ko delete bhi karo.

## Customer ke yahan

Lotus Park ko batao kya hua, aur Tulip Heights ko bhi: unka data kisi aur ke haath me tha. Wo mail bhi repair ka hissa hai.

[[code-tabs]]
