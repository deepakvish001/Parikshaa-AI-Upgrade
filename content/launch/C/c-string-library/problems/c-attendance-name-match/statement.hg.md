Film set par `n` naamon ka call register hai. Din bhar assistant `q` naam pukarta hai, aur har baar jaanna chahta hai ki wo naam kahan aata hai.

**`void match_name(char names[][21], int n, const char *called, int *before, int *same, int *after)` likho.** Ye `*before` mein rakhe ki register ke kitne naam dictionary order mein `called` se pehle aate hain, `*same` mein kitne bilkul `called` hain, aur `*after` mein kitne uske baad aate hain.

Yahan dictionary order matlab `strcmp` ka order: letters unke character codes se compare hote hain, isliye har capital letter har small letter se pehle aata hai, aur `Ram` `Ramu` se pehle aata hai. Padhna aur print karna likha hua hai.
