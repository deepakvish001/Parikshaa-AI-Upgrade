Ye raha poora counting pass:

```text
seen = {0: 1}          # the empty prefix, before day 1
pre = 0, count = 0
for each value x, left to right:
    pre += x
    count += seen[pre - k]     # earlier prefixes p with pre - p = k
    seen[pre] += 1             # only then remember this prefix
```

`pre - k` ke barabar har pichhla prefix ek aise stretch ki shuruaat batata hai jo aaj khatam hota hai. To `seen[pre - k]` aaj khatam hone wale achhe stretches ki ginti hai. Ise har din jodne se har achha stretch ek baar gina jaata hai, apne right end par.

Daalne se pehle dhoondhna kyun? Agar pehle daalo aur k = 0 ho, to aaj ka prefix khud ko paata hai, aur tum ek khaali stretch gin lete ho. Pehle dhoondhne par map me sirf aaj se pehle ke prefixes hote hain.

Kharcha n lookups aur n inserts hai: average O(n) time, O(n) memory. Brute force saare n·(n + 1)/2 stretches aazmaata hai.

**Ginti kitni badi ho sakti hai?** Agar saari n values 0 hon aur k = 0, to har stretch ginta hai: n·(n + 1)/2. n = 10^5 ke liye ye 5000050000 hai, 2147483647 se zyada. `count` ko `long long` ya `long` me rakho. Prefix ko bhi 64 bits chahiye: 10^9 ki 2·10^5 values milkar 2·10^14 banti hain.

**Hal kiya udaharan 1** chai ki tapri ka data 3 tarah chalata hai: brute force, window aur prefix + map. Brute force aur map dono 7 kehte hain. Window 1 kehta hai. Program 7 stretches ki list bhi deta hai, taaki tum kuch haath se jaanch sako: 1..5 `5 - 2 + 3 - 3 + 2 = 5` hai, aur 3..7 `3 - 3 + 2 + 4 - 1 = 5` hai.

> **Note:** Map prefixes rakhta hai, values nahi. Value repeat ho to koi asar nahi; repeat hua prefix hi stretch banata hai.
