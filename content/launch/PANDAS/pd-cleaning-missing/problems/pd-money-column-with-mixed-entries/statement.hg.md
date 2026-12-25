Post office ke clerk ne ek din ke money order amounts ek column mein type kiye. Kuch cells mein asli **number** hai, jaise `500`. Baaki mein **text** hai, jaise `Rs450`, `1,200`, `Rs2,000` ya `lost`.

Cell **readable** hai agar wo number hai, ya aisa text hai jo har comma aur bilkul shuru ka ek `Rs` hatane ke baad sirf digits reh jaata hai. Baaki sab **unreadable** hai: `12x`, `Rs-5`, `4.5`, `450Rs`, `Rs`.

**Function `total_amount(col)` likho.** `col` dtype `object` wali Series hai: number cells Python `int` hain aur text cells `str`. Do whole numbers return karo: readable amounts ka total, aur unreadable cells ki ginti. Agar kuch bhi readable nahi to total `0` hai.
