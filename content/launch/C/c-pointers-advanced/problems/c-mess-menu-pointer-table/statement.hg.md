`n` din wale menu boards ke **do functions likho**. Board dish ka naam copy nahi karta: har din ek `char *` hai jo `m` name cards mein se ek ko point karta hai, isliye kai din (do boards par) ek hi card ko point kar sakte hain.

- `void swap_days(char *board[], int x, int y)` is board ke din `x` aur `y` par jo dikh raha hai use aapas mein badalta hai. Positions `0` se shuru hoti hain. Koi aur din, aur doosra board, nahi badalna chahiye.
- `int days_with(char *board[], int n, const char *dish)` batata hai ki `n` dinon mein se kitne dinon par board bilkul `dish` naam dikhata hai.

Program cards padhta hai, boards `1` aur `2` bharta hai, tumhare functions call karta hai aur print karta hai.
