Ek builder ka sales system aur ek property portal wahi flats jaante hain, par apne apne shabdon mein. Pehli koshish mein ₹72.5 lakh wala flat theek tha, ₹64.07 lakh wala ek paisa galat, aur unknown code wale 25 flats available dikh gaye. Ab ek table tay ho gayi hai.

**`to_listing(unit)` likho.** `unit` builder ka ek record hai. `{"listing": {...}}` return karo, jismein theek ye chhe fields hon:

| Hamara | Unke kis field se |
|---|---|
| `ref` | `prj`, phir `/`, phir `unit_no`; dono aise text hain jo khaali nahi |
| `bedrooms` | `config`: `1` se `9` tak ek digit, kitne bhi spaces, phir `BHK` chhote ya bade letters mein: wahi digit. Ya `1RK`, usi tarah likha: `0` |
| `area_sqft` | `area`, 0 se bada poora number. `area_unit` `SQFT` ya `SQM` hai; ek square metre 10.764 square feet hai, nearest whole tak round, aadha upar |
| `price_paise` | `price_lakh`, ek text jismein digits hain aur shayad ek point aur ek ya do digits aur. Ek lakh 100000 rupees, ek rupee 100 paise. `None` matlab "price on request", aur wo `None` hi rehta hai |
| `status` | `stat`: `AV` `available` hai, `BK` `held` hai, `SD` aur `RG` dono `sold` hain |
| `ready_from` | `possession`: `RTM` `now` hai; `01` se `12` tak ke month wala `MM/YYYY` `YYYY-MM` ban jaata hai |

Text apne niyam par theek theek baithna chahiye; ek space bhi zyada ho to nahi baithta. Agar unka koi field gaayab hai ya apne niyam par nahi baithta, to iski jagah `{"problems": [...]}` return karo, jismein unke aise **saare** fields ke naam hon, aur koi listing nahi. Unke baaki fields maayne nahi rakhte. Naamon ko program sort karta hai.
