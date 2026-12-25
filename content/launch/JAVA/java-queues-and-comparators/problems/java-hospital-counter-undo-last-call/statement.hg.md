Hospital counter patients ko danger level se bulata hai: **sabse zyada danger pehle**, aur barabar hon to jo **pehle aaya**. Kabhi clerk jaldi mein bula deta hai aur call wapas leta hai.

**Class `Counter` likho** teen methods ke saath.
- `void arrive(String name, int danger)`: patient wait karne lagta hai.
- `String serve()`: agla patient wait karna band karta hai; naam return karo, ya koi wait na kare to `null`.
- `String undo()`: **sabse taaza call jo abhi wapas nahi li gayi** use wapas lo. Wo patient phir wait karta hai, **purani jagah ke saath**: jaise wo apne pehle arrival time par aaya ho. Naam return karo, ya wapas lene ko koi call na ho to `null`.

Program `null` ke liye `none` print karta hai.
