Search `ok(x)` ko lagbhag 30 se 60 baar call karta hai, to `ok` tez hona chahiye. Zyaadatar ye ek **greedy** hota hai: 1 simple rule ke saath baayen se daayen 1 pass, bilkul greedy-basics wale algorithms jaisa. Fark ye hai ki ab greedy "best plan kya hai?" ka jawab nahi deta. Wo jawab deta hai "**is fixed x ke saath mujhe sabse kam kitne stops, tanks, vans ya closings chahiye?**". Phir `ok(x)` bas "kya wo ginti zyada se zyada k hai?" hai.

Fixed range R wale scooter ke liye:

- Jab tak battery chale, chalte raho.
- Charge sirf **khatam hone se pehle wale aakhri point** par karo, yaani jab agla point wahan se R km se zyada door ho jahan tumne aakhri baar charge kiya.
- Agar akela 1 gap R se lamba hai, to koi plan nahi chalta.

```cpp
// fewest charging stops with range R (points sorted, p[0] = start, p.back() = town)
long long stopsNeeded(const vector<long long>& p, long long R) {
    long long stops = 0, charged = p[0];
    for (size_t i = 1; i < p.size(); i++) {
        if (p[i] - p[i - 1] > R) return LLONG_MAX;               // 1 gap too long
        if (p[i] - charged > R) { stops++; charged = p[i - 1]; }  // charge as late as possible
    }
    return stops;
}
```

```java
// fewest charging stops with range R (points sorted, p[0] = start, p[n - 1] = town)
static long stopsNeeded(long[] p, long R) {
    long stops = 0, charged = p[0];
    for (int i = 1; i < p.length; i++) {
        if (p[i] - p[i - 1] > R) return Long.MAX_VALUE;           // 1 gap too long
        if (p[i] - charged > R) { stops++; charged = p[i - 1]; }  // charge as late as possible
    }
    return stops;
}
```

**Greedy sahi kyun hai.** Ye greedy-basics wala "stays ahead" proof hai. Koi bhi plan lo jo town pahunchta hai, aur uske stops ko greedy ke stops se 1-1 karke compare karo. Greedy ka pehla stop wo sabse door point hai jahan tak tum pehle charge par pahunch sakte ho, to wo doosre plan ke pehle stop jitna door to hai hi. Uske baad greedy apna doosra charge road par kam se kam utna aage shuru karta hai, to uska doosra stop bhi kam se kam utna door hai, aur aise hi aage. Greedy kabhi peeche nahi hota, to use kabhi kisi plan se zyada stops nahi chahiye. Agar greedy ko k se zyada chahiye, to har plan ko chahiye.

**Check me kya dekhna hai:**

- **Gino, banao mat.** Check ko sirf ek number chahiye. Use kabhi plan store nahi karna padta, to wo O(n) time aur O(1) extra memory me rehta hai.
- **Sort ek baar, bahar.** Agar points ya ghar unsorted aate hain, to unhe search se pehle 1 baar sort karo, `ok` ke andar nahi.
- **Jaldi ruko** jab ginti k se aage nikal jaaye, ya jab jod limit paar kare. Jawab pehle hi "nahi" hai, aur jaldi rukne se numbers bhi chhote rehte hain (iske baare me agle section me aur).

Hal kiya udaharan 1 ye search 3 roads par chalata hai. Har jawab ke saath wo uske aas-paas ki 6 values ke liye `ok(R)` print karta hai, `F F F T T T`, aur jawab ko ek dheeme scan se check karta hai jo R = 1, 2, 3, ... try karta hai jab tak pehla chalne wala na mile.
