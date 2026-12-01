## Samasya

**Hall 3 me `n` seats hain. Seat `i` par roll number `r_i` hai, aur roll numbers seat 1 se seat `n` tak badhte jaate hain. `q` sawaalon `x` me se har ek ke liye wo seat print karo jis par `x` hai, ya -1 agar kisi seat par nahi hai.**

```
Input:
7 3
1203 1210 1225 1240 1258 1263 1291
1240 1291 1200

Output:
4
7
-1
```

Roll 1240 seat 4 par baitha hai aur roll 1291 seat 7 par. Kisi student ka roll 1200 nahi hai, to wo line -1 hai.

## Samasya samjho

> **Note:** Ye chapter ka blank-file problem hai. Tumhare starter me sirf ek khaali `main` hai. Input padhna, search karna aur print karna tum khud likhte ho, to type karne se pehle input format dheere se padho.

Hal ka dhaancha:

```
sorted rolls + many questions -> one seat number (or -1) per question
```

Statement ko tod kar dekho:

- **Rolls sorted hain aur sab alag hain.** Poora hal isi baat par khada hai.
- **Seats 1 se shuru hoti hain.** Hamari languages me arrays index 0 se shuru hote hain, to answer index plus 1 hai.
- **Jo roll hall me nahi, wo -1 deta hai.** Ye error nahi hai; ye ek normal answer hai.
- **Har sawaal alag hai.** Same roll do baar poochha ja sakta hai, aur use do baar same answer milta hai.

### Input ke sawaal

- Kitni seats aur sawaal? **Dono 50000 tak.**
- Roll number kitna bada? **10^6 tak**, to har jagah `int` kaafi hai, aur yahan `lo + hi` bhi overflow nahi ho sakta.
- Kya sawaal har roll se chhota ya bada ho sakta hai? **Haan.** Dono ko -1 print karna hai.

## Hal tak pahuncho

Chalo kuch sawaal haath se chalate hain.

**Example 1:** sample, rolls `1203 1210 1225 1240 1258 1263 1291`. `x = 1291` ke liye index 0 se haath se:

- `lo = 0, hi = 6`, `mid = 3`, roll 1240 hai. 1240 < 1291, to 1291 seats 1 se 4 me nahi ho sakta. `lo = 4` karo.
- `lo = 4, hi = 6`, `mid = 5`, roll 1263 < 1291 hai. `lo = 6` karo.
- `lo = 6, hi = 6`, `mid = 6`, roll 1291 hai. Mil gaya: `6 + 1 = 7` print karo.

**Kyun ye example?** Saat ki jagah teen nazar. Har nazar bachi hui seats me se lagbhag aadhi phenk deti hai.

**Example 2:** same rolls par `x = 1200`. Nazar indexes 3, 1 aur 0 par padti hai. Wahan har roll bada hai, to `hi` baayein khisakta rehta hai. Index 0 ke baad `hi = -1` aur `lo = 0`: range khaali hai. -1 print karo.

**Kyun ye example?** Ye dikhata hai ki roll gayab ho to search kaise khatam hoti hai: kuch dhoondh kar nahi, balki seats khatam hokar.

**Example 3:** ek seat jis par roll 999999 hai, aur sawaal 999999.

**Kyun ye example?** Yahan shuru se hi `lo = hi = 0` hai. `while (lo < hi)` jaisa likha loop kabhi chalta hi nahi aur galti se -1 print karta hai. Loop `lo <= hi` hona chahiye.

Observations:

- Agar beech wala roll `x` se chhota hai, to uske baayein har roll bhi chhota hai, kyunki list sorted hai. To poora baayan hissa, beech wala bhi, ja sakta hai.
- Bada hone par ulti taraf yahi baat lagti hai.
- Invariant ye hai: **agar `x` hall me hai, to wo seats `lo..hi` me hai.** Har move ise sach rakhta hai, aur range har baar chhoti hoti hai, to loop hamesha khatam hota hai.

### Brute force

Pehli seat se seats par chalo aur jab roll match ho to ruko.

```
for each question x:
    answer = -1
    for i in 0 .. n - 1:
        if r[i] == x: answer = i + 1; stop
    print answer
```

Ye sahi hai, aur ise sorting ki zaroorat bhi nahi. Par gayab roll saari `n` seats par chalta hai. 50000 seats aur 50000 sawaalon ke saath ye 2.5 · 10^9 comparisons tak hai, bahut slow, C++ me bhi.

### Optimal

Sorting ka faayda uthao. Wo range `lo..hi` rakho jo abhi bhi `x` rakh sakti hai. Beech wali seat `mid = lo + (hi - lo) / 2` dekho:

- wahan ka roll `x` ke barabar: answer `mid + 1`, ruko;
- wo `x` se chhota: `lo = mid + 1`;
- wo `x` se bada: `hi = mid - 1`.

Jab `lo > hi`, koi seat nahi bachi: answer -1. Har nazar par range aadhi hoti hai, to ek sawaal ko zyada se zyada lagbhag log2(50000), yaani 16 nazar chahiye. Saare sawaal milkar lagbhag 50000 · 16 = 8 · 10^5 steps lete hain.

`(lo + hi) / 2` ki jagah `mid = lo + (hi - lo) / 2` kyun? Yahan dono chalte hain, kyunki indexes 50000 se neeche hain. Badi search me `lo + hi` `int` ki seema paar kar sakta hai, isliye lesson ka template hamesha safe form use karta hai. Ek template rakho aur har baar wahi use karo.

Galat raaste jo learners sach me lete hain:

- **`while (lo < hi)`.** Ye ek seat bina check kiye ruk jaata hai. Sample 3 ise pakad leta hai.
- **`mid` print karna.** Wo 0-based index hai. Seat numbers `mid + 1` hain.
- **Java ka `Arrays.binarySearch` jaisa ka taisa print karna.** Roll gayab ho to ye `-(insertion point) - 1` lautaata hai, jaise -1, -3 ya -8, hamesha -1 nahi. Har negative result ko tumhe khud -1 banana hai.

## Code likho

Pehle sanity checks:

- Kya program `n` aur `q`, phir `n` rolls, phir `q` sawaal padhta hai?
- Kya loop `while (lo <= hi)` hai?
- Kya moves `mid` ko chhodte hain (`mid + 1` aur `mid - 1`), taaki range hamesha chhoti ho?
- Kya har sawaal ke liye `pos` -1 par reset hota hai?
- Kya answer `mid + 1` hai?

C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> r(n);
    for (int& v : r) cin >> v;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1, pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (r[mid] == x) { pos = mid + 1; break; }
            if (r[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        cout << pos << '\n';
    }
    return 0;
}
```

Wahi Java me. 50000 answers ke saath output ek `StringBuilder` me banao aur ek baar print karo:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] r = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) r[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int lo = 0, hi = n - 1, pos = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (r[mid] == x) { pos = mid + 1; break; }
                if (r[mid] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(pos).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

C++ me `lower_bound(r.begin(), r.end(), x)` bhi chalta hai: index paane ke liye `r.begin()` ghatao, phir check karo ki index `n` se neeche hai aur wahan ka roll `x` ke barabar hai. Loop ek baar khud likhna hi is problem ka maqsad hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har sawaal ke liye range `lo..hi` ko chhota hote dekhte hain.

[[visual:seat-search-dry-run]]

**Time complexity:** har sawaal par O(log n), to reading milakar zyada se zyada O((n + q) · log n). Brute force O(n · q) hai.

**Space complexity:** rolls ke liye O(n).

Tests jo edge cases cover karte hain:

- 1 seat, roll milne aur na milne ke saath.
- Pehle roll se neeche, aakhri roll se upar, aur do rolls ke beech ke sawaal.
- Har seat ek baar poochhi gayi, aur same sawaal kai baar poochha gaya.
- Rolls jo apne seat numbers ke barabar hain, aur rolls 1 aur 1000000.
- 50000 sawaal jo saare aakhri seat maangte hain, jo `lo < hi` ko pakadte hain.

Aam galtiyan:

- `lo <= hi` ki jagah `lo < hi`.
- 0-based index print karna.
- -1 ki jagah negative `binarySearch` result print karna.
- Sawaalon ke beech `pos` reset karna bhool jaana.

Interview follow-ups:

- **Agar roll numbers dohra sakte to?** Tab "wo seat" unique nahi hai. Agla chapter ek value ki pehli aur aakhri seat dhoondhta hai.
- **Agar list sorted na hoti to?** Use ek baar sort karo, seat numbers rolls ke saath rakh kar, ya hash map use karo. Aadha karne ke liye order chahiye.

**Revision card:** sorted list, range `lo..hi`, beech me nazar, wo aadha chhodo jo `x` nahi rakh sakta, loop jab tak `lo <= hi`, answer `mid + 1` ya -1.

**Binary search isliye chalti hai kyunki sorting batati hai ki kaunsa aadha answer nahi rakh sakta.**
