Builder ke system ke ek flat ko hamare portal ki listing mein badlo, ya un fields ke naam do jo theek nahi baithte.

Dono systems wahi flats apne apne shabdon mein jaante hain. Pehli koshish mein ₹64.07 lakh wala flat ek paisa galat tha, aur unknown code wale flats available dikh gaye.

**`to_listing(unit)` likho.** `unit` builder ka ek record hai. `{"listing": {...}}` return karo, jismein theek ye chhe fields hon:

| Hamara | Unke kis field se |
|---|---|
| `ref` | `prj`, phir `/`, phir `unit_no`; dono aise text hain jo khaali nahi |
| `bedrooms` | `config`: `1` se `9` tak ek digit, kitne bhi spaces, phir `BHK` chhote ya bade letters mein: wahi digit. Ya `1RK`, usi tarah likha: `0` |
| `area_sqft` | `area`, 0 se bada poora number. `area_unit` `SQFT` ya `SQM` hai; ek square metre 10.764 square feet hai, nearest whole tak round, aadha upar |
| `price_paise` | `price_lakh`, ek text jismein digits hain aur shayad ek point aur ek ya do digits aur. Ek lakh 100000 rupees, ek rupee 100 paise. `None` matlab "price on request", aur wo `None` hi rehta hai |
| `status` | `stat`: `AV` `available` hai, `BK` `held` hai, `SD` aur `RG` dono `sold` hain |
| `ready_from` | `possession`: `RTM` `now` hai; `01` se `12` tak ke month wala `MM/YYYY` `YYYY-MM` ban jaata hai |

Text apne niyam par theek theek baithna chahiye: ek space bhi zyada ho to nahi baithta.

Unka koi field gaayab ho ya niyam par na baithe, to **iski jagah `{"problems": [...]}` return karo**: unke aise **saare** fields ke naam, kisi bhi kram mein, aur koi listing nahi. Unke baaki fields maayne nahi rakhte.
