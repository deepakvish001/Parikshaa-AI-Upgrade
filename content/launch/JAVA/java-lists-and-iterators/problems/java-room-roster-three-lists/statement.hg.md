Student names ki array `beds` (bed `1` `beds[0]` hai) se list banane wale teen methods likho.

- `static List<String> board(String[] beds)`: array wala **wahi data**. Array ka badlaav ispar dikhe, aur ispar `set` array badle. Koi naam add na kar sake.
- `static List<String> notice(String[] beds)`: **abhi jaise** names, jo kabhi na badlein: `set` aur `add` `UnsupportedOperationException` throw karein.
- `static List<String> draft(String[] beds)`: wahi names se shuru, `set` aur `add` allowed. Array kabhi nahi badalti, aur array ke baad ke badlaav ismein nahi dikhte.

Program har method shuru mein ek baar call karta hai, phir `q` operations chalata hai.
