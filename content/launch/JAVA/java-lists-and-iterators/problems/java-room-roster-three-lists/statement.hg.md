Ek hostel apne ek wing ke students ke naam array `beds` mein rakhta hai (bed `1` yaani `beds[0]`). Teen logon ko isse bani ek list chahiye.

**Teen methods likho.**

- `static List<String> board(String[] beds)`: warden ka board. Ye array **wahi data** hai: array badle to board par dikhe, aur board par `set` karo to array badle. Ismein koi naam jod nahi sakta.
- `static List<String> notice(String[] beds)`: chhapa hua notice. Ismein naam **abhi jaise hain** waise rehte hain aur kabhi nahi badalte: `set` aur `add` `UnsupportedOperationException` dete hain.
- `static List<String> draft(String[] beds)`: student ki apni kachchi list. Ye unhi naamon se shuru hoti hai aur `set` aur `add` chalne deti hai. Ye array ko kabhi nahi badalti, aur array ke baad ke badlaav ismein nahi dikhte.

Program har method shuru mein ek baar bulata hai, phir `q` operations chalata hai.
