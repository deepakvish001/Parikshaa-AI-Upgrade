Ek log record ki aisi copy return karo jismein personal data chhupa ho, kitni bhi gehraai par.

Ek pathology lab apne booking app ka request log bahar ke support desk ko bhejna chahti hai. Har request mein patients ke naam, phone aur janm tithi hain, kuch lists ke andar gehraai mein.

**`mask(record, hide, tail)` likho.** `hide` aur `tail` key ke naamon ke set hain, chhote letters mein. Key ke capital letters se fark nahi padta: `Phone` aur `PHONE` dono `phone` hain.

Poore record mein jao, lists mein bhi:

- **`hide` wali key:** uski value `"***"` ban jaati hai, chahe kuch bhi ho: text, number, list ya poora object. Sirf `null` waisa hi `null` rehta hai.
- **`tail` wali key:** har text aur har whole number, **us key ke neeche kitni bhi gehraai par**, aisa text ban jaata hai jismein aakhri do ko chhodkar har character `*` hai. 4 ya kam characters hon to saare `*`. Number ka minus bhi ek character hai. `true`, `false` aur `null` waise hi rehte hain. Iske neeche `hide` key ho to us par pehla niyam hi chalega.
- Baaki sab waisa hi rehta hai. Keys kabhi nahi badalti.

**Masked copy return karo, aur `record` ko khud mat badlo**: app abhi bhi usi se kaam karta hai. Function ke aas paas ka program ye check karke `untouched` naam se print karta hai.
