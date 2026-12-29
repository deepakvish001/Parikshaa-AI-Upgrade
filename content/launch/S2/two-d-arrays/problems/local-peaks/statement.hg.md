Tumhe `n` rows aur `m` columns ka grid milta hai. Har cell me us jagah ki lake se **height** hai, aur lake se neeche wali jagah **negative** hai.

Cell **peak** tab hai jab uski height har padosi se **strictly badi** ho. Padosi upar, neeche, left aur right ke cells hain. Edge cells ke padosi kam hote hain: kone ke 2, baaki edge cells ke 3. Map ke bahar ki jagah nahi ginti.

Function `countPeaks(g)` likho. Ye grid `g` leta hai aur peaks ki ginti lautata hai. Uske aas-paas ka program input padhta hai aur tumhare function ka lautaya number print karta hai.

Agar kisi cell ka koi neighbour usi height ka hai, to wo peak nahi hai. Sirf 1 cell wale map me koi neighbour nahi hota, isliye wo cell peak hai. Jawab 0 bhi ho sakta hai.
