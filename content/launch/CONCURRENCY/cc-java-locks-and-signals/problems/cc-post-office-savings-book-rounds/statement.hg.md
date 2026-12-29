**Class `PostBank` likho**, `PostBank(Book book, int n)` ke saath, `n` logon ki savings jise do threads ek saath use karte hain. Paisa padhne ya badalne ka ek hi tareeka hai: accounts `1..n` ke liye `book.get(a)` aur `book.set(a, value)`.

- `void deposit(int a, long x)` account `a` mein `x` jodta hai.
- `boolean transfer(int from, int to, long x)` `x` bhejta hai aur `true` deta hai. Agar `from` mein `x` se kam hai, to kuch nahi badalta aur `false` deta hai.
- `long audit()` saare `n` accounts ka sum deta hai.

Har method aisa chalna chahiye jaise wo **akela** chal raha ho, `synchronized` use karke. Paisa kho nahi sakta, koi account `0` se neeche nahi ja sakta, aur audit ko kabhi aadha hua transfer nahi dikhna chahiye.

Class ke aas paas ka program likha hua hai. Har round mein do requests hain. Pehla clerk apne kaam ke beech mein roka jaata hai, doosra clerk shuru hota hai, phir pehla aage badhta hai. Isliye pehli request hamesha pehle hui maani jaati hai.
