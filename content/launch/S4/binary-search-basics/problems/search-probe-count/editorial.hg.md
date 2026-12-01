## Samasya

**Ek register me `n` numbers non-decreasing order me hain. Har request `x` ke liye bataayi gayi binary search chalao (`lo = 0, hi = n - 1`, loop jab tak `lo <= hi`, middle neeche round) aur print karo ki rukne se pehle wo kitni middle lines dekhti hai, chahe `x` mile ya na mile.**

```
Input:
8 3
3 8 12 19 25 31 40 52
19 52 26

Output:
1
4
3
```

19 pehli middle line par hai, to 1 nazar. 52 bilkul daayein hai, to search 3 baar daayein jaati hai: 4 nazar. 26 register me nahi hai; search 3 nazar ke baad haar maan leti hai.

## Samasya samjho

> **Note:** Yahan sawaal "`x` kahan hai?" nahi, balki "search ne kitna kaam kiya?" hai. Iska answer dene ke liye tumhe tareeka bilkul waisa hi copy karna hai. Jo search same line alag tareeke se dhoondhti hai wo alag ginti deti hai.

Statement ko tod kar dekho:

- **Tareeka tay hai.** Wahi shuruaat, wahi loop condition, wahi middle, wahi moves.
- **Middle neeche round hota hai.** Indexes 0 se 7 par pehla middle `0 + 7 / 2 = 3` hai, 4 nahi.
- **Har compare kiya gaya middle ek nazar hai**, jo `x` dhoondhta hai wo bhi.
- **Gayab `x` ki bhi ginti hai**: `lo > hi` hone tak daali gayi nazar.

Hal ka dhaancha:

```
sorted numbers + requests -> one count of looks per request
```

### Input ke sawaal

- Register kitna lamba? **30000 lines tak.** To ek ginti zyada se zyada 15 hai, jaisa hum neeche dikhaate hain.
- Kya numbers dohra sakte hain? **Haan.** Tareeka us pehli copy par rukta hai jis par uski nazar padti hai, jo register ki pehli copy na bhi ho.
- Indexes kahan se shuru hote hain? **0 se**, bilkul lesson ke template ki tarah. Register ki line 1 `a[0]` hai aur aakhri line `a[n - 1]`.

## Hal tak pahuncho

Chalo tareeka haath se chalate hain. Hum `lo`, `hi` aur `mid` 0-based indexes me likhte hain, jaise template karta hai.

**Example 1:** `3 8 12 19 25 31 40 52`, request 26.

- `lo = 0, hi = 7`: `mid = 3`, us par 19. Nazar 1. 19 < 26, to `lo = 4`.
- `lo = 4, hi = 7`: `mid = 5`, us par 31. Nazar 2. 31 > 26, to `hi = 4`.
- `lo = 4, hi = 4`: `mid = 4`, us par 25. Nazar 3. 25 < 26, to `lo = 5`.
- Ab `lo = 5 > hi = 4`. Ruko: 3 nazar.

**Kyun ye example?** Ye bina kuch mile khatam hota hai, aur aakhri nazar tab padti hai jab sirf 1 line bachi ho. `lo < hi` jaisa likha loop wo nazar chhod deta hai.

**Example 2:** `7 7 7 7 7`, requests 7, 8 aur 1 dete hain 1, 3 aur 2.

**Kyun ye example?** Dohraav tareeka nahi badalta: 7 pehle middle, `a[2]` par mil jaata hai. Ye ye bhi dikhata hai ki daayein jaana (indexes 2, 3, 4) aur baayein jaana (indexes 2, 0) alag ginti ki nazar le sakta hai, kyunki middle neeche round hota hai.

**Example 3:** 4 lines `2 4 6 8`, har ek maangi gayi. Ginti 2, 1, 2 aur 3 hai.

**Kyun ye example?** Even length par do middles, indexes 1 aur 2, dono "middle" hain, aur sirf neeche round karna index 1 deta hai. Jo program upper middle leta hai wo yahan 3, 2, 1, 2 paata hai.

Observations:

- Har nazar ya to search rok deti hai ya middle line aur uske ek taraf ka sab kuch phenk deti hai. To `L` lines ki range agli nazar ke liye zyada se zyada `L / 2` lines (neeche round) chhodti hai.
- 30000 lines se shuru karke ranges zyada se zyada 30000, 15000, 7500, 3750, 1875, 937, 468, 234, 117, 58, 29, 14, 7, 3, 1 hain. Ye **15 nazar** hain, kisi bhi request ki sabse zyada.

### Brute force

Register ke asli tukdon par tareeka chalao. Jo hissa abhi bhi mumkin hai use apni list ki tarah lo, uska middle index `(L - 1) / 2` dekho, aur jo aadha rakhte ho use kaat lo.

```
looks(part, x):
    if part is empty: return 0
    m = (len(part) - 1) / 2
    if part[m] == x: return 1
    if part[m] < x: return 1 + looks(part[m + 1 ..], x)
    return 1 + looks(part[.. m - 1], x)
```

Length `L` ke tukde ka middle theek wahi line hai jo template ka `lo + (hi - lo) / 2` chunta hai, to ginti sahi hai. Par har kaat aadhi list tak copy karti hai: har request par lagbhag `n` copy kiye numbers. 30000 lines par 30000 requests ke saath ye lagbhag 9 · 10^8 copies hain, bahut slow.

### Optimal

Kuch copy mat karo. Do indexes `lo` aur `hi` rakho jo tukde ko mark karte hain, bilkul statement ki tarah, aur ek counter:

```
looks = 0
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    looks = looks + 1
    if a[mid] == x: stop
    if a[mid] < x: lo = mid + 1
    else: hi = mid - 1
```

Simulation **hi** answer hai, aur ye har request par zyada se zyada 15 steps leta hai: kul 30000 · 15 = 4.5 · 10^5 steps.

Galat raaste:

- **Compare ke baad ginna.** Agar tum sirf chooki nazar par 1 jodte ho, to dhoondhne wali nazar kho jaati hai, aur sample 1 19 ke liye 0 print karta hai.
- **`lo < hi`.** 1-line range ki aakhri nazar gayab ho jaati hai. Sample 3 1 ki jagah 0 print karta hai.
- **Upper middle.** `lo + (hi - lo + 1) / 2` doosri searches ke liye theek middle hai, par wo nahi jo statement use karta hai.

## Code likho

Pehle sanity checks:

- Kya har request ke liye counter 0 par reset hota hai?
- Kya wo compare se pehle badhta hai?
- Kya loop `lo <= hi` aur middle `lo + (hi - lo) / 2` hai?
- Kya search `x` dhoondhne wali pehli nazar par rukti hai?

C++ program:

```cpp
for (int k = 0; k < q; k++) {
    int x;
    cin >> x;
    int lo = 0, hi = n - 1;
    int looks = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        looks++;
        if (a[mid] == x) break;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << looks << '\n';
}
```

Wahi Java me:

```java
for (int k = 0; k < q; k++) {
    int x = in.nextInt();
    int lo = 0, hi = n - 1;
    int looks = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        looks++;
        if (a[mid] == x) break;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    out.append(looks).append('\n');
}
```

[[code-tabs]]

Numbers 10^9 tak jaate hain, jo `int` me aata hai. Indexes 30000 se neeche rehte hain, to yahan `(lo + hi) / 2` bhi overflow nahi hota; phir bhi hum safe form likhte hain, kyunki yahi ek template hai jo hum har jagah use karte hain.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har request ki nazar ginte hain.

[[visual:register-looks-dry-run]]

**Time complexity:** har request par O(log n), zyada se zyada 15 nazar, to reading ke saath O(n + q · log n). Brute force har request par O(n) hai.

**Space complexity:** register ke liye O(n).

Tests jo edge cases cover karte hain:

- 1 line, mila aur nahi mila (dono 1 nazar).
- 2 aur 4 lines, jahan lower middle maayne rakhta hai.
- 7 lines, ek poora search tree: ginti 3 2 3 1 3 2 3.
- Dohraaye numbers, aur pehle number se neeche aur aakhri se upar ki requests.
- 30000 requests jo saari chookti hain, jo sabse zyada nazar leti hain.

Aam galtiyan:

- Sirf chooki nazar ginna.
- `lo <= hi` ki jagah `lo < hi`.
- Upper middle.
- Counter reset na karna.

Interview follow-ups:

- **`n` lines ke liye sabse zyada kitni nazar?** `floor(log2 n) + 1`. 30000 ke liye ye 15 hai.
- **Kya `(lo + hi) / 2` ke liye ginti same hai?** Haan, jab kuch overflow na ho to wahi number. Safe form tabhi maayne rakhta hai jab `lo + hi` `int` ki seema paar kar sake.

**Revision card:** har compare kiye middle ki ek nazar, compare se pehle gini; middle neeche round; loop jab tak `lo <= hi`; zyada se zyada `floor(log2 n) + 1` nazar.

**Binary search isliye tez hai kyunki har nazar bache hue ka aadha phenk deti hai, aur nazar ginna ye dikha deta hai.**
