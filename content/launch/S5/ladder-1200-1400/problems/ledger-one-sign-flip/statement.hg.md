Lalaji Chandni Chowk me apni kapde ki dukaan ka hisaab ek lambe ledger me rakhte hain. Season ka poora hisaab **ek line** me likha hai: numbers, `+` aur `-` ke nishaan, aur brackets. Ek bracket ek vyapari ki entries ko group karta hai, aur bracket ke aage ka `-` uske andar ka sab kuch ghata deta hai. Udaharan ke liye, `1-(2-(3-4))` ka matlab hai `1 - (2 - (3 - 4)) = 1 - 3 = -2`.

Unka munim maanta hai ki usne shayad **ek nishaan galat** copy kiya hai. Lalaji ummeed wale insaan hain. Wo jaanna chahte hain ki hisaab sabse accha kitna ho sakta hai:

**Zyada se zyada ek nishaan badlo, `+` ko `-` ya `-` ko `+`, aur line ki sabse badi value print karo.**

Kuch na badalna bhi allowed hai. Sirf `+` aur `-` badle ja sakte hain; numbers aur brackets waise hi rehte hain.

Udaharan me, aakhri `-` badalne se `1-(2-(3+4)) = 1 - (2 - 7) = 6` milta hai, aur koi aur badlav isse behtar nahi, to jawab `6` hai.

Line ke niyam:

- Isme sirf digits aur characters `+ - ( )` hain, bina spaces ke.
- Number me 1 se 10 digits hain, koi leading zero nahi (par `0` khud allowed hai), aur wo zyada se zyada `10^9` hai.
- Har `+` ya `-` do hisson ke **beech** khada hai: line ke shuru me ya `(` ke turant baad koi nishaan nahi.
- Brackets kabhi khaali nahi hote, aur har `(` ka apna `)` hai.

Function `bestAfterOneFlip(s)` likho, jo wo sabse badi value lautata hai. Python aur C me naam `best_after_one_flip` hai. Line me `200000` characters aur `100000` nishaan ho sakte hain, isliye har badlav aazma kar poori line dobara nikalna bahut hi dheema hai. Brackets `100000` gehre tak ek ke andar ek ho sakte hain.
