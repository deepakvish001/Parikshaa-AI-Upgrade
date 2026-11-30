Tagore Hostel ke mess me aaj counter par `n` dishes hain, number `0` se `n − 1` tak. Dish `i` ka ek daam hai. Ek **thali** dishes ka koi bhi chunaav hai: har dish ya to usme hai ya nahi. Thali khaali ho sakti hai, aur usme har dish bhi ho sakti hai. To theek `2^n` thaliyan hain.

Mess secretary Meera ko unki **saari** list chahiye, ek tay kram me, aur ye bhi jaanna hai ki kitni thaliyan `B` rupaye ke budget me aati hain.

**Kram.** Pehle dish `0` ka faisla karo, phir dish `1` ka, aur aise hi aage. Har dish par, jo thaliyan use **skip** karti hain wo sab un thaliyon se pehle aati hain jo use **take** karti hain. To khaali thali sabse pehle aati hai aur har dish wali thali sabse aakhir me.

Jaise, 3 dishes lo: dal (`0`), rice (`1`) aur sabzi (`2`). Kram me 8 thaliyan ye hain:

1. skip, skip, skip: khaali thali
2. skip, skip, take: sabzi
3. skip, take, skip: rice
4. skip, take, take: rice, sabzi
5. take, skip, skip: dal
6. take, skip, take: dal, sabzi
7. take, take, skip: dal, rice
8. take, take, take: dal, rice, sabzi

**Har thali isi kram me print karo, har line par ek: usme dishes ki ginti, phir unke daam index ke kram me. Phir print karo ki kitni thaliyon ka kul daam `B` se zyada nahi hai.** Khaali thali ki line `0` hai, aur uska total `0` hai, to wo hamesha budget me aati hai. Same daam wali do dishes phir bhi do alag dishes hain.

Ise ek recursive function `listThalis(prices, i, cur, total, budget, lines)` se likho (Python aur C me: `list_thalis`). Dishes `0` se `i − 1` tak ka faisla ho chuka hai, `cur` me li gayi dishes hain, aur `total` unka daam hai. Function pehle dish `i` ke bina khud ko call karta hai, phir dish `i` ko `cur` me jodta hai, uske saath khud ko call karta hai, aur use phir hata deta hai. Jab `i = n` ho, `cur` ek poori thali hai: function `lines` me ek line jodta hai. Ye lautata hai ki uski kitni thaliyan budget me aati hain.
