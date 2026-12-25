Ek train stations `1, 2, ..., s` par jaati hai. Rider station `b` par chadhta hai aur station `d` par utarta hai. Har rider ek thread hai. `b` se `d` tak har station par rider ek kaam khatam karta hai, aur train tabhi chal sakti hai jab **train mein sawaar har kisi** ka kaam ho jaaye. Guard main thread hai.

**Class `Journey` likho.**

- `void board()`: guard ise is station par chadhne wale har rider ke liye ek baar call karta hai, us rider ka thread start hone se pehle.
- `void finishStation()`: aage jaane wale rider ka is station ka kaam ho gaya. Ye tabhi lautta hai jab train is station se chal chuki ho.
- `void getOff()`: station `d` par rider ka aakhri kaam ho gaya aur wo hamesha ke liye utar jaata hai. Ye rukta **nahi**.
- `int leaveStation()`: guard ise har station par ek baar call karta hai. Ye tab tak rukta hai jab tak sawaar har rider `finishStation` ya `getOff` call na kar de, train chalata hai, aur batata hai ki kitne riders abhi bhi sawaar hain.

Class ke aas paas ka program likha hua hai. Agar threads atke reh jaayein to wo `STUCK` print karta hai.
