**C++:**

- `unordered_set<long long> s; s.reserve(2 * n);` buckets ek baar alag rakh deta hai, taaki set baar-baar rehash na kare.
- `s.insert(x).second` batata hai ki x naya tha ya nahi. `s.count(x)` sirf dekhta hai.
- Pair key: use pack karo, `(long long)x * M + y`, ya O(log n) me `set<pair<int,int>>` lo. `unordered_set<pair<int,int>>` ko compile hone se pehle tumhara apna hash chahiye.
- Buckets ke liye floor division: `x >= 0 ? x / w : -((-x + w - 1) / w)`. Saada `/` 0 ki taraf round karta hai.
- `std::gcd` aur `llabs` `long long` par chalte hain. Apne function ka naam kabhi `gcd` mat rakho.

**Java:**

- `HashSet<Long>` ko `long` keys chahiye. `int` expression `Integer` me box hota hai, aur `Integer` kabhi `Long` ke barabar nahi, to `contains` chupchaap `false` kehta hai. `(long) x * M + y` likho.
- `record Point(int x, int y)` `equals` aur `hashCode` deta hai. Saadi class ko dono haath se likhne padte hain.
- `s.add(x)` `true` lautata hai jab x naya tha. `Math.floorDiv(x, w)` floor deta hai, negative x ke liye bhi. gcd se pehle `Math.abs`.
- Boxed `HashSet` lagbhag 2·10^5 values time me sambhal leta hai. Chhoti values ke liye `boolean[]` kahin tez hai.

**Dono:** hash set ka koi tay order nahi, aur C++ aur Java alag order me iterate karte hain. Jab order maayne rakhe, set order me kabhi print mat karo. Input order me print karo, ya pehle sort karo, jaise hal kiye udaharan 2 aur 4 karte hain.

> **Note:** Packed key aur record ek hi samasya hal karte hain. Packed key tez hai aur kam memory leti hai; record padhne me aasaan hai aur usme galti mushkil hai.
