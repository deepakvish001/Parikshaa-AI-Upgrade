Hostel mess mein `m` name cards hain, har dish ka ek. Do notice boards, board `1` aur board `2`, `n` din ka menu dikhate hain. Board naam copy nahi karta: har din ek `char *` hai jo ek card ko point karta hai, isliye kai din (dono boards par) ek hi card ko point kar sakte hain.

**Ye do functions likho.**
- `void swap_days(char *board[], int x, int y)` is board ke din `x` aur `y` par jo dikh raha hai use aapas mein badalta hai. Positions `0` se shuru hoti hain. Koi aur din, aur doosra board, nahi badalna chahiye.
- `int days_with(char *board[], int n, const char *dish)` batata hai ki `n` dinon mein se kitne dinon par board bilkul `dish` naam dikhata hai.

Program cards padhta hai, boards bharta hai, tumhare functions call karta hai aur print karta hai.
