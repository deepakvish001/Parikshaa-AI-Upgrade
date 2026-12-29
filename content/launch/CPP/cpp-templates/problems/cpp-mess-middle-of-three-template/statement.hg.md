`template <class T> T middleOf(const T& a, const T& b, const T& c)` likho, jo **beech wali value** lautaye: teeno ko order mein rakhne par doosri jagah wali.

Values sirf `<` se compare ho sakti hain. Do ya teen values barabar hon to wo saath ki jagah leti hain, to `5 5 9` ka beech wala `5` hai.

Program `middleOf` ko `int`, `string` aur apne type `Clock` (din ka time) ke saath call karta hai, jisme `<` hai. `Clock` tumhare code ke neeche declare hota hai, to sirf template hi uske kaam aa sakta hai.
