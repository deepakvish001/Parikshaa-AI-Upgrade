**Function `house_bill(orders)` likho.** `orders` ek DataFrame hai jisme columns `house` (text, missing ho sakta hai) aur `rupees` (integer) hain. Ek DataFrame return karo jisme columns `house`, `slips` (orders ki ginti) aur `rupees` (unka total) hon, har house ki ek row.

Bina house wale saare orders (guests aur teachers) milkar **ek aur row banate hain jo sabse aakhir me** ho, jiska `house` missing hi rahe. Baaki rows alphabetical order me. Totals poore paise ke barabar hon, isliye ye orders gayab na hon. Program missing house ko `NaN` print karta hai.
