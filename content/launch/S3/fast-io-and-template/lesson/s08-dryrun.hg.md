Yahan badalne wala data structure output buffer hai. Neeche wala program 5 lines chhapta hai: `ready`, 4, 7 aur 9 ke squares, aur `done`. Har frame me milao ki **buffer** me kya ruka hai aur asal me **screen** tak kya pahuncha.

1st line turant nikalti hai, kyunki C++ me `endl` aur Java me `out.flush()` flush karwaate hain. Agli 4 lines program khatam hone tak sirf buffer me jama hoti hain: `main` ka lautna `cout` flush karta hai, aur Java me aakhri `out.flush()` ye karta hai.

End se pehle wala frame dekho. Saare prints ho chuke, phir bhi screen par sirf `ready` hai. Aakhri `out.flush()` ke bina Java program theek wahin khatam hota hai aur wo 4 lines kho jaati hain.
