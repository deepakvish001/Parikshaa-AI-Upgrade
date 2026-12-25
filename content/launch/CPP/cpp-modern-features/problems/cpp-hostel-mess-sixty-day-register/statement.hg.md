Ek hostel mess `n` students mein se har ek ke liye rakhta hai ki din `1` se `60` mein se kis din usne wahan khaya. Shuru mein kisi ne nahi khaya.

**Class `Register` likho, jo har student ka ek `bitset<60>` rakhe.**

- `Register(int n)`
- `void mark(int s, int day)` aur `void unmark(int s, int day)` din ko khaya ya nahi khaya set karte hain.
- `void flip(int s)` student `s` ke har din ko ulta kar deta hai.
- `int days(int s)` un dino ki ginti hai jab `s` ne khaya.
- `int both(int a, int b)` un dino ki ginti hai jab dono ne khaya.
- `int nobody()` un dino ki ginti hai jab kisi student ne nahi khaya.
- `bool full(int s)` batata hai ki `s` ne saare 60 din khaya ya nahi.
- `string show(int s)` 60 characters `1` ya `0` deta hai, **din 1 sabse pehle**.

Commands padhne wala program likha hua hai.
