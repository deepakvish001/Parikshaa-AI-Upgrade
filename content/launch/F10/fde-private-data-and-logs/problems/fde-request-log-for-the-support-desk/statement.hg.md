Ek pathology lab ka booking app kabhi kabhi fail hota hai. Lab apna request log ek bahar ke support desk ko bhejna chahti hai, par har request mein patients ke naam, phone aur janm tithi hain, kuch to lists aur family members ke andar gehraai mein.

**`mask(record, hide, tail)` likho.** Ye `record` ki ek copy lautata hai jo bhejne ke liye safe hai. `hide` aur `tail` key ke naamon ke set hain, chhote letters mein.

Poore record mein jao, kitni bhi gehraai ho, lists mein bhi. Key ko set se milaate waqt capital letters ka fark mat dekho: `Phone` aur `PHONE` dono `phone` hain.

- `hide` wali key ke neeche ki value `"***"` ban jaati hai, chahe kuch bhi ho: text, number, list ya poora object. Sirf `null` waisa hi `null` rehta hai, taaki support ko dikhe ki value thi hi nahi.
- `tail` wali key ke neeche har text aur har whole number, **us key ke neeche kitni bhi gehraai par**, aisa text ban jaata hai jismein aakhri do ko chhodkar har character `*` hai. 4 ya usse kam characters hon to saare `*` ho jaate hain. Number ka minus bhi ek character hai. `true`, `false` aur `null` waise hi rehte hain. Iske neeche koi `hide` key ho to us par pehla niyam hi chalega.
- Baaki sab waisa hi rehta hai. Keys kabhi nahi badalti.

Tumhare return ke baad app usi record ke saath kaam karta rehta hai, isliye **`record` ko khud mat badlo**. Function ke aas paas ka program ye check karta hai aur `untouched` naam se print karta hai.
