**`void match_name(char names[][21], int n, const char *called, int *before, int *same, int *after)` likho.** Ye `*before` mein rakhe ki register ke `n` naamon mein se kitne dictionary order mein `called` se pehle aate hain, `*same` mein kitne bilkul `called` hain, aur `*after` mein kitne uske baad aate hain.

Yahan dictionary order matlab `strcmp` ka order: letters unke character codes se compare hote hain, isliye har capital letter har small letter se pehle aata hai, aur `Ram` `Ramu` se pehle aata hai. Program ise `q` naamon ke liye call karta hai; padhna aur print karna likha hua hai.
