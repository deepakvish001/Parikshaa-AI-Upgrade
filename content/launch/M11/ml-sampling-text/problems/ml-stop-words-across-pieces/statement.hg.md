Ek word game mein computer apni line chhote **tukdon** (pieces) mein likhta hai, ek ke baad ek. Piece poora word, aadha word ya ek akshar ho sakta hai. Players kuch **stop words** tay karte hain. Jaise hi ab tak likhe text mein koi stop word aa jaaye, computer rok diya jaata hai.

Pieces bina kisi gap ke jodte jaate hain; space ko `_` likha jaata hai. Stop word ek piece mein shuru hokar baad wale piece mein khatam ho sakta hai.

Har piece ke baad ab tak ka text dekho:

- Agar usme koi poora stop word nahi hai, to agla piece padha jaata hai.
- Agar kam se kam ek hai, to padhna khatam. Ab tak ke text ke saare stop words mein se wo jagah lo jahan **sabse pehle** wala **shuru** hota hai. Us jagah se pehle ka text rakha jaata hai; wahan se aage sab phenk diya jaata hai.

Agar koi stop word kabhi nahi aata, to saare pieces padhe jaate hain aur poora text rakha jaata hai.

**`cut_at_stop(pieces, stops)` likho.** Dono strings ki lists hain, koi string khaali nahi. Rakha hua text, jo khaali ho sakta hai, aur padhe gaye pieces ki ginti return karo.
