Ek painter tyohaar ke banner banata hai. Capital letters, small letters, digits aur baaki signs ke daam alag hain, isliye har banner word ke liye wo chaaron kism ginta hai.

**Function `void count_banner(const char *word, int *upper, int *lower, int *digit, int *other)` likho.** Ye `*upper` mein `word` ke capital letters ki ginti rakhta hai, `*lower` mein small letters ki, `*digit` mein digits `0` se `9` ki, aur `*other` mein baaki sab characters ki.

In chaar variables mein **pichhle word ki ginti abhi bhi padi ho sakti hai**. Function ke aas paas ka program likha hua hai: wo har word `scanf` aur `%s` se padhta hai, tumhara function call karta hai aur chaar numbers print karta hai. Header `ctype.h` mein `isupper`, `islower` aur `isdigit` milte hain.
