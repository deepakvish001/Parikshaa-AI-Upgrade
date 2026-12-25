Hostel mess har din ka ek register page rakhta hai. Page par token numbers likhe hote hain, **chhote se bade tak sorted**. Page ka har token number theek do baar likha hai, lunch aur dinner par, sirf ek number ko chhodkar jo ek hi baar likha hai.

Warden `q` sawaal poochta hai. Har sawaal me ek din hota hai, aur ek hi din kai baar poocha ja sakta hai. **Har sawaal ke liye wo number batao jo us page par sirf ek baar likha hai.**

Function `lonelyToken(page, size)` likho (Python aur C me: `lonely_token`) jo ek page ke liye ye number lautaye. Ye har sawaal par ek baar call hota hai, isliye ise poora page padhne se bahut tez hona chahiye: O(log size) ka target rakho.
