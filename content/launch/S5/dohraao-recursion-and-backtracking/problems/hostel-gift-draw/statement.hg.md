Ganga Hostel ki teesri manzil par `n` dost rehte hain, `1` se `n` tak numbered. Diwali par wo gift draw karte hain: har dost **theek ek** gift deta hai, aur har dost ko **theek ek** gift milta hai. Do niyam ise mazedaar banate hain:

- koi bhi **khud ko** gift nahi deta;
- koi bhi apne **roommate** ko gift nahi deta.

Kuch dost manzil ke kisi aur dost ke saath kamra share karte hain; baaki akele rehte hain. Ek kamre me zyada se zyada do log hain.

Ek **way** `p_1 p_2 … p_n` likha jaata hai, jahan `p_i` wo dost hai jise dost `i` ka gift milta hai. Isme har dost theek ek baar aata hai.

**Ways ki ginti print karo, aur phir har way apni line par, dictionary order me.** Dictionary order pehle `p_1` milata hai; barabar ho to `p_2`; aur aise hi aage. Agar koi way hai hi nahi, to sirf `0` print karo.

Jaise, 4 doston ke saath jahan dost 1 aur 2 roommates hain, dost 1 ko 3 ya 4 ko dena hoga, aur dost 2 ko bhi. To 3 aur 4 ko gift 1 aur 2 se milte hain, aur 1 aur 2 ko 3 aur 4 se. Isse 4 ways bante hain: `3 4 1 2`, `3 4 2 1`, `4 3 1 2` aur `4 3 2 1`.

Ek recursive function `giveFrom(i)` likho (Python aur C me: `give_from`) jo chune ki dost `i` ka gift kise milega, doston ko badhte kram me aazmate hue aur unhe chhodte hue jo koi niyam todte hain ya jinhe pehle se gift mil chuka hai, phir dost `i + 1` ke liye khud ko bulaye. Jab saare `n` dost chun chuke hon, to wo way record kare.
