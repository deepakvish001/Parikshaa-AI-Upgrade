**Class `Journey` likho**, rider threads ka barrier jo station `b` par judte aur `d` par nikalte hain, stations `1, 2, ..., s` par. `b` se `d` tak har station par rider ek kaam karta hai; train tabhi chalti hai jab **har sawaar** ka kaam ho jaaye. Guard main thread hai.

- `void board()`: guard ise is station par chadhne wale har rider ke liye ek baar call karta hai, us rider ka thread start hone se pehle.
- `void finishStation()`: aage jaane wale rider ka is station ka kaam ho gaya. Ye tabhi lautta hai jab train is station se chal chuki ho.
- `void getOff()`: station `d` par rider ka aakhri kaam ho gaya aur wo hamesha ke liye utar jaata hai. Ye rukta **nahi**.
- `int leaveStation()`: guard ise har station par ek baar call karta hai. Ye tab tak rukta hai jab tak sawaar har rider `finishStation` ya `getOff` call na kar de, train chalata hai, aur batata hai ki kitne riders abhi bhi sawaar hain.

Class ke aas paas ka program likha hua hai. Agar threads atke reh jaayein to wo `STUCK` print karta hai.
