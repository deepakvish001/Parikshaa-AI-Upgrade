Railway collection reports print karta hai. Paise ki har amount `Rs ` (ek space ke saath) aur uske baad digits se likhi hoti hai, aur usme commas **Indian tareeke** se lagne chahiye: aakhri teen digits ka ek group, aur unse pehle har group do digits ka. To `Rs 12345678` ban jaata hai `Rs 1,23,45,678`.

**Function `addCommas(line)` likho** jo har amount mein commas laga kar line return kare.

- Sirf `Rs ` ke theek baad wale digits amount hain. Train number, ticket number aur baaki saare digits waise hi rehte hain.
- Amount pehle non-digit character par khatam hoti hai. Isliye decimal point ke baad wale digits nahi badalte.
- Amount itni lambi ho sakti hai ki `Number` use exact na rakh paaye. Uske digits, shuru ke zeros bhi, same rehne chahiye.
