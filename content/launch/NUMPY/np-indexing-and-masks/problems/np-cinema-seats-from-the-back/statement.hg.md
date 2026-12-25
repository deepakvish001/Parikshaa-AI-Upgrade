Ek cinema mein `n` seats ki ek lambi row hai. `seats[i]` seat `i` par baithe insaan ka ticket number hai. Usher sabse pehle **aakhri** seat check karta hai, phir aage ki taraf aata hai aur sirf har `k`-vi seat dekhta hai.

**Function `back_seats(seats, k)` likho.** `seats` ek 1-D `int64` array hai aur `k` ek positive integer. Seats `n`, `n - k`, `n - 2k`, ... ke ticket numbers isi order mein return karo (seats 1 se numbered hain), jab tak seat number kam se kam 1 rahe.

Result `seats` ka **view** hona chahiye, copy nahi: wo wahi memory use kare. Aisa na ho to program `copy` print karta hai. `seats` ko mat badlo.
