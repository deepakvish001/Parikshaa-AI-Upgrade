Interviews me 2D prefix sums "submatrix ka jod", "ek region me 1s gino" ya "sabse bada square jiska jod zyada se zyada k ho" ke roop me aate hain. Difference arrays "flight bookings", "car pooling" ya "har samay kitni meetings overlap karti hain" ke roop me aate hain. Tumhara pehla kaam kahani ke andar rectangle ya interval dekhna hai.

Pehle brute force bolo: har rectangle par loop, har query O(n·m). Phir plan aur uski cost do. Apne guards ka naam lo: kona, `d[r]` nahi balki `d[r+1]`, extra row aur column, aur 64-bit jod.

Contests me (ratings lagbhag 1100 se 1500, aur ICPC regionals), ye tools aksar ek bade idea ka 1 kadam hote hain. Difference array ginta hai ki har point ko kitne intervals dhakte hain. 2D prefix har `k × k` square ko O(1) me test karta hai, aur `k` par binary search sabse achha size dhoondhta hai. 2000 × 2000 tak ka grid aksar matlab hai "kuch O(n·m) passes".
