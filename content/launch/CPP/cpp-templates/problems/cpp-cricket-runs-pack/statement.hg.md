Cricket scorer ko ek partnership ke scores ek row mein milte hain: kabhi ek bhi nahi, kabhi chhe. Kuch `int` mein aate hain aur kuch `long long` mein (season totals bade ho sakte hain, aur corrections negative).

**Do function templates likho jo kitne bhi arguments lein:**
- `long long totalRuns(Ts... scores)`: saare scores ka sum. Har score ka apna integer type ho sakta hai.
- `int bigScores(Ts... scores)`: kitne scores `50` ya usse zyada hain.

Bina kisi argument ke dono `0` lautate hain. Kai bade `int` values ka sum `int` mein nahi aata.

Inke aas paas ka program har row padhta hai aur tumhare templates ko utne hi arguments se call karta hai jitne row mein hain.
