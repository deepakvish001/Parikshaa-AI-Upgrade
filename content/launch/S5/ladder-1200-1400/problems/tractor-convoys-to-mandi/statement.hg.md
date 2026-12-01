Peraai ke mausam me ganne ke tractor ek patli nahar wali sadak par Saharanpur ke paas mandi ki taraf jaate hain. Mandi ka gate sadak par jagah `D` par hai. Is pal sadak par `n` tractor hain: tractor `i` jagah `p` par hai aur ek tay speed `v` se gate ki taraf chal raha hai.

Sadak itni patli hai ki **overtake** nahi ho sakta. Jab tez tractor aage ke dheeme tractor ko pakad leta hai, to wo dheema ho kar theek uske peeche chalta hai. Tab se wo ek **kaafile** ki tarah saath chalte hain, dheeme wale ki speed se. Jo tractor kisi kaafile ko pakadta hai wo us kaafile me jud jaata hai.

Jo tractor aage wale ko **theek mandi ke gate par** pakadta hai wo uske saath pahunchta hai, to wo usi kaafile ka hissa gina jaata hai. Jo tractor gate ke baad hi pakad paata, wo pakadta hi nahi: wo baad me pahunchta hai, akela ya apne kaafile ke saath.

**Print karo ki kitne kaafile mandi pahunchte hain, aur har ek me kitne tractor hain, us kram me jisme wo pahunchte hain.**

Jaise, gate 12 par, 10 par speed 1 wala tractor aur 8 par speed 4 wala tractor: akele wo samay 2 aur 1/2 par pahunchte, to peeche wala pakad leta hai aur dono samay 2 par saath pahunchte hain: 2 ka ek kaafila.

Ek function `convoys(D, tractors)` likho jo sizes lautaye, pehle pahunchne wala kaafila pehle. Pahunchne ke samay `999999999 / 999999998` jaise fractions hain, aur do alag samay itne paas ho sakte hain ki `double` unhe alag na bata sake: unhe 64-bit integers se bilkul sateek milao (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). 30000 tak tractor ho sakte hain.
