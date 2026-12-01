## Samasya

**Board par `n` prices non-decreasing order me hain, aur prices dohra sakte hain. `q` purses `x` me se har ek ke liye wo sabse bada price print karo jo `x` se zyada nahi hai, ya -1 agar har price `x` se zyada hai.**

```
Input:
7 3
20 35 35 50 80 80 120
80 30 10

Output:
80
20
-1
```

80 rupees wala captain theek 80 price wale player ke paise de sakta hai, par 120 ke nahi, to uska answer 80 hai. 30 rupees ke saath 35 zyada hai aur 20 sabse achha hai. 10 rupees ke saath kuch fit nahi hota, to answer -1 hai.

Is tarah ke answer ka ek naam hai: ye list me `x` ka **floor** hai, wo sabse bada element jo `x` se upar nahi. Ye tumhe baar baar milega, schedules me ("aakhri bus jo 9:40 tak nikalti hai"), price lists me, aur course me aage mushkil searches ke andar.

## Samasya samjho

> **Note:** Answer ek **price** hai, position nahi aur player nahi. Agar teen players 80 ke hain, to 80 ke purse ka answer bas 80 hai. Dohraav se print karne wali cheez nahi badalti, par ye badalta hai ki tumhe kaunsi search likhni hai: jo search "koi bhi 80" par ruk jaaye wo yahan theek hai, jabki "pehla 80" dhoondhne wali search ko zyada dhyaan chahiye. Hum dekhenge ki hamari search ko iski parwaah kyun nahi.

Statement ko tod kar dekho:

- **Board sorted hai, non-decreasing.** Barabar prices ek doosre ke paas baithte hain.
- **"`x` se zyada nahi" ka matlab `price ≤ x`.** Purse ke barabar price affordable hai. Yahi ek shabd code me `<` aur `<=` ke beech faisla karta hai.
- **Hume aisa sabse bada price chahiye.** Saare affordable prices me sabse mehnga.
- **Koi affordable price nahi to -1.** Ye theek tab hota hai jab `x` pehle price `a_1` se chhota ho.
- **Captains board nahi badalte.** Har sawaal ka answer same list par diya jaata hai.

Hal ka dhaancha:

```
sorted prices + many purses -> one price (or -1) per purse
```

### Input ke sawaal

- Kitne prices aur purses? **Dono 50000 tak.** To `n · q` 2.5 · 10^9 ho sakta hai: har captain par poora scan bahut slow hai.
- Numbers kitne bade? **10^9 tak.** Ye 32-bit `int` me aata hai (seema 2147483647 hai). Hum kabhi do prices nahi jodte, to kuch overflow nahi ho sakta. Index `mid` phir bhi aadat se `lo + (hi - lo) / 2` se nikaalte hain.
- Kya purse har price se bada ho sakta hai? **Haan.** Tab answer board ka aakhri price, `a_n`, hai.
- Kya purse har price se chhota ho sakta hai? **Haan.** Tab answer -1 hai.

### Output ke sawaal

- Har captain ki ek line, usi order me jisme wo aaye.
- Answer ya to board ka ek price hai ya -1. Ye kabhi aisa number nahi jo board par na ho, jaise khud purse.

## Hal tak pahuncho

Chalo kuch purses haath se chalate hain.

**Example 1:** sample board `20 35 35 50 80 80 120` (indexes 0 se 6) aur purse 80.

Purse dhyaan me rakh kar board dekho. Har price ko "fits" (≤ 80) ya "too much" (> 80) mark karo:

```
20   35   35   50   80   80   120
fits fits fits fits fits fits too much
```

Saare "fits" pehle aate hain, phir saare "too much". Ye kismat nahi hai. Board sorted hai, to agar ek price fit hai, to uske baayein har price chhota ya barabar hai aur wo bhi fit hai. Aur agar ek price zyada hai, to uske daayein har price bhi zyada hai. **Answer aakhri "fits" hai.** Yahan wo index 5 hai, price 80.

**Kyun ye example?** Ye wo tasveer dikhata hai jis par poora hal bana hai: kisi bhi purse ke liye sorted list ek "haan" block aur ek "nahi" block me bat jaati hai. Isme ek exact match, 80, bhi hai, aur exact match lena zaroori hai.

**Example 2:** wahi board aur purse 30.

```
20   35       35       50       80       80       120
fits too much too much too much too much too much too much
```

Aakhri "fits" index 0 hai, price 20.

**Kyun ye example?** Purse do prices, 20 aur 35, ke beech padta hai. Answer chhota padosi hai, kabhi khud purse nahi, aur kabhi theek upar wala price nahi.

**Example 3:** wahi board aur purse 10. Har price "too much" hai. Koi aakhri "fits" nahi, to answer -1 hai.

**Kyun ye example?** Ye khaali "haan" block hai. Jo bhi program hamesha board ka koi element padhta hai, jaise bina check ke `a[i - 1]`, wo yahan toot jaata hai.

Ab tak ke observations:

- Ek tay purse ke liye board kisi jagah tak "fits" hai aur uske baad "too much". Koi bhi block khaali ho sakta hai.
- Answer boundary wala price hai, "fits" ki taraf.
- Dohraav ek hi block ke andar baithte hain. Purse 80 ke saath dono 80 fit hain; purse 79 ke saath dono zyada hain. Do barabar prices kabhi alag nahi hote.

**Index 0 se haath se.** Koi code likhne se pehle idea ko purse 30 ke liye board par chalao, har nazar ke baad `lo`, `hi`, `mid` aur ab tak ka best price likhte hue:

- `lo = 0, hi = 6`: `mid = 3`, price 50. Zyada hai, to answer index 3 ke baayein hai: `hi = 2`. Ab tak best: koi nahi.
- `lo = 0, hi = 2`: `mid = 1`, price 35. Phir zyada: `hi = 0`. Ab tak best: koi nahi.
- `lo = 0, hi = 0`: `mid = 0`, price 20. Ye fit hai! 20 yaad rakho, aur kuch mehnga dhoondhne daayein dekho: `lo = 1`.
- `lo = 1 > hi = 0`: kuch nahi bacha. Answer aakhri yaad kiya price, 20, hai.

Saat ki jagah teen nazar. Dekho ki pehli do nazar ko kuch kaam ka nahi mila, aur ye theek hai: unme se har ek ne phir bhi aadha board phenk diya. Ye bhi dekho ki search 20 milne par nahi ruki. Fit hone wala price sirf ek **candidate** hai; search tab tak daayein chalti rehti hai jab tak ye sabit na ho jaaye ki koi mehnga fit nahi hota.

Ek galat raasta jo bahut learners pehle lete hain: **"`x` dhoondho, aur agar wo nahi hai, to jahan wo hota uske theek pehle wala element lo."** Ye idea bhaav me sahi hai, par ye ek simple search ko do cases me tod deta hai, mila aur nahi mila, aur har case ka apna off-by-one hai. Dohraav ke saath ye aur bigadta hai: agar tum 80 dhoondhte ho aur pehle 80 par pahunchte ho, to "theek pehle wala element" 50 hai, jo galat hai. Seekh: **`x` mat dhoondho. "fits" aur "too much" ke beech ki boundary dhoondho.** Ye ek hi case hai, aur dohraav se fark nahi padta.

### Brute force

Har price check karo aur sabse bada fit hone wala rakho:

```
for each purse x:
    best = -1
    for each price p on the board:
        if p <= x and p > best:
            best = p
    print best
```

Ye sahi hai, aur ye sorting ka use bhi nahi karta. Isme koi special case bhi nahi: agar kuch fit nahi hota, to `best` -1 hi rehta hai. Hum ise chhote tests ke checker ki tarah use karte hain.

Ye kitna slow hai? Ye har captain ke liye saare `n` prices dekhta hai: `n · q` steps. Limits par ye 50000 · 50000 = 2.5 · 10^9 comparisons hain. Ek C++ program second me shayad 10^9 simple steps karta hai, to ise kuch seconds lagte hain; Python ko kai minute lagenge. Bahut slow.

Ek chhota sudhaar ye hai ki daayein siron se chalo aur pehle fit hone wale price par ruk jaao, kyunki wahi answer hai. Ye bade purses me madad karta hai, par `a_1` se neeche ka purse phir bhi poora board chalta hai, to worst case nahi badalta.

### Optimal

Hum jaante hain ki board `fits fits … fits | too much … too much` jaisa dikhta hai, aur hume aakhri "fits" chahiye. Binary search theek yahi achhe se dhoondhti hai: **ek list me boundary jo pehle "haan" aur phir "nahi" hai.**

Chapter ka template ek extra variable, `best`, ke saath use karo, ab tak fit hua sabse mehnga price:

```
lo = 0, hi = n - 1, best = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= x:          // fits
        best = a[mid]        // a candidate; maybe there is a costlier one
        lo = mid + 1         // so look to the right
    else:                    // too much
        hi = mid - 1         // the answer, if any, is to the left
print best
```

Ye sahi kyun hai? Ye invariant dimaag me rakho:

- **`lo` ke baayein har price fit hai** (wo `x` se zyada nahi).
- **`hi` ke daayein har price zyada hai** (wo `x` se bada hai).
- **`best` index `lo - 1` wala price hai**, ya -1 jab `lo` abhi 0 hi ho.

Shuru me 0 ke baayein kuch nahi aur `n - 1` ke daayein kuch nahi, aur `best = -1`: teeno sach hain. Jab `a[mid]` fit hota hai, to `mid` tak ka har price bhi fit hai (board sorted hai), to `lo` ko `mid + 1` par le jaana pehla niyam bana rehne deta hai; aur `best = a[mid]` ab `lo - 1` wala price hai. Jab `a[mid]` zyada hai, to `mid` se aage har price zyada hai, to `hi` ko `mid - 1` par le jaana doosra niyam rakhta hai. Har step range `lo..hi` chhoti karta hai, to loop khatam hota hai, aur `lo = hi + 1` par khatam hota hai. Tab `lo` ke baayein sab fit hai aur `lo` se aage sab zyada: `lo - 1` theek aakhri "fits" hai, aur `best` me uska price hai, ya -1 agar koi "fits" hai hi nahi.

Dekho search kya kabhi nahi karti: wo kabhi akele `a[mid] == x` compare nahi karti. Barabar aur chhota dono ek hi tarah, "fits", treat hote hain. Isiliye dohraav ka koi kharcha nahi. Agar teen 80 hain aur purse 80 hai, to search un sab ke aage daayein chalti rehti hai aur 120 se pehle ki boundary par rukti hai.

Ye kitna tez hai? Har nazar range aadhi karti hai, to ek captain ko zyada se zyada lagbhag log2(50000), yaani 16 nazar chahiye. Saare captains milkar: 50000 · 16 = 8 · 10^5 nazar. Ab input padhna hi slow hissa hai.

**Library ke saath.** Aakhir me boundary index `lo` fit hone wale prices ki ginti hai. Standard libraries ise tumhare liye dhoondh sakti hain:

- C++: `upper_bound(a.begin(), a.end(), x) - a.begin()` `x` se **bade** pehle price ka index hai, jo hamara aakhri `lo` hai. Answer us index minus 1 par hai, agar wo kam se kam 0 ho.
- Python: `bisect.bisect_right(a, x)` wahi index deta hai.
- Java me arrays ke liye `upper_bound` nahi hai. Values dohrayein to `Arrays.binarySearch` **koi bhi** matching index lautaata hai, to `35 35` par tum bata nahi sakte ki usne kaunsa 35 dhoondha. Isiliye lesson kehta hai: apni search khud likho. (`TreeSet` me `floor(x)` hai, par wo dohraav hata deta hai aur zyada memory leta hai; yahan wo theek hai, kyunki sirf price maayne rakhta hai, par haath se likha loop simple aur tez hai.)

`upper_bound` aur `lower_bound` aasaani se mix ho jaate hain. `lower_bound(x)` pehla price deta hai jo **kam se kam** `x` ho; `upper_bound(x)` pehla price deta hai jo `x` se **zyada** ho. "`x` se zyada nahi wala sabse bada price" ke liye tumhe `upper_bound` minus 1 chahiye. `lower_bound` minus 1 use karna "`x` se **chhota** sabse bada price" deta hai, jo exact match kho deta hai.

> **Note:** Jab bhi tum `index - 1` likho, poochho: kya index 0 ho sakta hai? Yahan ho sakta hai, jab bhi purse `a_1` se neeche ho. C++ me `a[-1]` undefined behaviour hai, Java me throw karta hai, aur Python me chupchaap **aakhri** element deta hai. Chupchaap wala sabse khatarnaak hai.

Teen wrong solutions jinke khilaaf hum test karte hain, har ek asli galti:

1. **`a[mid] <= x` ki jagah `a[mid] < x`.** Exact match "too much" maana jaata hai. Sample 1 par purse 80 50 print karta hai.
2. **Bina check ke `a[bisect_right(a, x) - 1]`.** Sample 1 par purse 10 index -1 banata hai, aur Python -1 ki jagah 120, sabse mehnga price, print karta hai.
3. **`while (lo <= hi)` ke saath `hi = n`.** Ye do templates ka mel hai: `hi = n` half-open style `while (lo < hi)` ka hai. Yahan jab purse har price cover karta hai, `lo` `n` tak chadhta hai, `mid` `n` ban jaata hai, aur `a[n]` array ke bahar hai. Java `ArrayIndexOutOfBoundsException` throw karta hai.

## Code likho

Pehle sanity checks:

- Kya test `a[mid] <= x` hai, taaki exact match fit ho?
- Kya `best` **har** captain ke liye -1 se shuru hota hai?
- Kya `hi` `n - 1` se shuru hota hai, `while (lo <= hi)` se mel khaata hua?
- Kya har branch `mid` chhodti hai (`mid + 1`, `mid - 1`), taaki range hamesha chhoti ho?
- Kya output ikattha karke ek baar print hota hai, kyunki 50000 lines ho sakti hain?

C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1;
        int best = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) {
                best = a[mid];
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
```

Wahi Java me, speed ke liye `BufferedReader` aur `StringBuilder` ke saath:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int x = Integer.parseInt(st.nextToken());
            int lo = 0, hi = n - 1;
            int best = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (a[mid] <= x) {
                    best = a[mid];
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

C++ me library version loop ke andar do lines hai:

```cpp
int i = (int)(upper_bound(a.begin(), a.end(), x) - a.begin()) - 1;
cout << (i >= 0 ? a[i] : -1) << '\n';
```

Dono versions same kaam karte hain. Loop kam se kam ek baar haath se likho, kyunki yahi "yaad rakho aur aage badho" pattern un problems me lautta hai jahan koi library function fit nahi hota, jaise list ki jagah ek number par search.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur dekhte hain ki har purse ke liye range chhoti hote hue `best` kaise badalta hai.

[[visual:purse-floor-dry-run]]

Dry run me purse 80 dekho. Pehla middle 50 hai: wo fit hai, to `best = 50` aur search daayein jaati hai. Agla middle doosra 80 hai: fit, `best = 80`, daayein jaao. Aakhri middle 120 hai: zyada, baayein jaao. Ab `lo > hi`, aur `best` 80 hai. Search kisi 80 par "barabar hone ki wajah se" nahi ruki: wo mehnga dhoondhti rahi aur koi nahi mila.

**Time complexity:** har captain par O(log n), `n = 50000` ke liye zyada se zyada 16 nazar, to reading ke saath O((n + q) · log n). Brute force O(n · q) hai, limits par lagbhag 2.5 · 10^9 steps.

**Space complexity:** board ke liye O(n), plus output.

Tests jo edge cases cover karte hain:

- 1 price, purse uske barabar aur 1 rupee kam.
- Har price se neeche purse (saare -1), aur sabse mehnge price par ya usse upar purse.
- Purse theek ek price ke barabar, har price ke liye.
- Purses jo do prices ke theek beech padte hain.
- Barabar prices ki lambi runs, aur board jisme har price same hai.
- Prices 1 aur 10^9, aur 50000 prices ke sabse bade boards.
- Har wrong solution par nishana lagaane wale bade tests: saare exact matches (`<` ke liye), saare bade purses (`hi = n` ke liye), saare chhote purses (bina check ke index -1 ke liye).

**Apna code brute force se check karo.** Submit karne se pehle ek chhota loop likho jo values 1 se 10 me se 1 se 8 prices ke random boards banaye (taaki dohraav aur exact matches aksar hon), 1 se 12 tak ke random purses, aur tumhari search ko brute force se compare kare. Aise kuch hazaar cases ek second lete hain aur lagbhag har `<` banaam `<=` ya `hi = n` ki chook pakad lete hain. Chhoti value ranges yahan maayne rakhti hain: 10^9 tak ke prices ke saath random purses lagbhag kabhi kisi price ke barabar nahi hote, aur exact-match bug chhupa reh jaata.

Aam galtiyan:

- `<=` ki jagah `<`.
- `i > 0` check kiye bina `a[i - 1]` padhna.
- Templates mix karna: `lo <= hi` ke saath `hi = n`, ya `lo < hi` ke saath `hi = n - 1`.
- Khud `x` dhoondhna aur phir not-found case "theek" karna.
- `upper_bound` minus 1 ki jagah `lower_bound` minus 1.
- Agle captain ke liye `best` reset karna bhool jaana.

Interview follow-ups:

- **`x` se kam se kam wala sabse sasta price (ceiling)?** Ulta karo: jab `a[mid] >= x`, save karo aur baayein jaao; warna daayein. C++ me wo `lower_bound` hai.
- **`x` se strictly chhota sabse bada price?** `<=` ko `<` karo, jo theek hamara pehla wrong solution hai, ab jaan boojh kar. Ya `lower_bound` minus 1.
- **Captain kitne players afford kar sakta hai?** Wo aakhri `lo` hai, "fits" block ka size: bina minus 1 ke `upper_bound`.
- **Agar purses bhi sorted aate to?** Tab board par baayein se daayein chalta ek pointer saare captains ka answer O(n + q) me de deta hai, is module ke pehle wala two-pointer idea.
- **Agar auction ke dauraan prices jodte aur hatate?** Tab sorted array update karne me slow hai; ek balanced tree (`std::multiset`, Java `TreeMap`) floor O(log n) me deta hai aur updates O(log n) me.

**Revision card:** sorted list "fits" phir "too much" me batti hai; boundary dhoondho, `x` nahi; `a[mid] <= x` par save karo aur daayein jaao, warna baayein; `best` -1 se shuru.

**Value mat dhoondho; wo jagah dhoondho jahan answer haan se nahi me badalta hai.**
