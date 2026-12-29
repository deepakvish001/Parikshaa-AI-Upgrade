**Function `total_amount(col)` likho.** `col` dtype `object` wali Series hai: number cells Python `int` hain aur text cells `str`, jaise `Rs450`, `1,200`, `Rs2,000` ya `lost`. Do whole numbers return karo: readable amounts ka total, aur unreadable cells ki ginti. Kuch bhi readable na ho to total `0` hai.

Cell **readable** hai agar wo number hai (jaise `500`), ya aisa text jo har comma aur bilkul shuru ka ek `Rs` hatane ke baad sirf digits reh jaata hai. Baaki sab **unreadable**: `12x`, `Rs-5`, `4.5`, `450Rs`, `Rs`.
