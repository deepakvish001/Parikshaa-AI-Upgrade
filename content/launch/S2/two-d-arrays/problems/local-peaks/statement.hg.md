Meera ka school trek club Uttarakhand me ek jheel ke paas camp kar raha hai. Teacher unhe area ka ek map deti hain, ek grid jisme `n` rows aur `m` columns hain. Har cell me us jagah ki **height** hai, jo jheel ke level se naapi gayi hai. Jo jagah jheel se neeche hai, uski height **negative** hai.

Club har **peak** par ek chhota jhanda lagana chahta hai. Ek cell peak hai jab uski height uske har neighbour ki height se **strictly badi** ho. Ek cell ke neighbours wo cells hain jo theek uske upar, neeche, left aur right hain. Map ke kinare wale cells ke neighbours kam hote hain: corner ke 2, baaki kinare wale cells ke 3. Map ke bahar ki jagah bilkul nahi ginti.

**Map me kitne peaks hain?**

Function `countPeaks(g)` likho. Ye grid `g` leta hai aur peaks ki ginti lautata hai. Uske aas-paas ka program input padhta hai aur tumhare function ka lautaya number print karta hai.

Agar kisi cell ka koi neighbour usi height ka hai, to wo peak nahi hai. Sirf 1 cell wale map me koi neighbour nahi hota, isliye wo cell peak hai. Jawab 0 bhi ho sakta hai.
