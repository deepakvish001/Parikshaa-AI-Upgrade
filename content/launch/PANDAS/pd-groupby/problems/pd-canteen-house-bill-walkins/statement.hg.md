School ki canteen har order ka bill student ke house par daalti hai. Guests aur teachers ka koi house nahi, isliye unke orders mein house khali hota hai. Accountant chahta hai ki totals poore cash box ke barabar hon, isliye ye orders gayab nahi hone chahiye.

**Function `house_bill(orders)` likho.** `orders` ek DataFrame hai jisme columns `house` (text, missing ho sakta hai) aur `rupees` (integer) hain. Ek DataFrame return karo jisme columns `house`, `slips` (orders ki ginti) aur `rupees` (unka total) hon, har house ki ek row.

Bina house wale saare orders milkar **ek aur row banate hain jo sabse aakhir mein** ho, jiska `house` missing hi rahe. Baaki rows alphabetical order mein hon. Program missing house ko `NaN` print karta hai.
