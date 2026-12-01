## Samasya

**Har shift ki report `n` letters ki string hai, pehle kuch `G` (achhe) aur phir kuch `B` (kharaab), kabhi kisi `B` ke baad `G` nahi. `t` shifts me se har ek ke liye pehle `B` ka 1-based number print karo, ya -1 agar koi `B` nahi hai.**

```
Input:
3
8
GGGGGBBB
4
GGGG
3
BBB

Output:
6
-1
1
```

`GGGGGBBB` me pehla `B` letter 6 hai. `GGGG` me koi `B` nahi, to -1. `BBB` shuru se kharaab hai, to answer 1 hai.

Pehli nazar me ye ek line ka problem hai: pehla `B` dhoondho. Har language me iske liye function hai. Is problem ka maqsad alag hai: ye tumhari pehli binary search hai kisi aisi cheez par jo **numbers ki sorted list nahi** hai. Report haan/nahi answers ki ek list hai jo ek baar badalti hai, "nahi" se "haan", aur binary search ko bas itna hi chahiye.

## Samasya samjho

> **Note:** Binary search ko numbers nahi chahiye. Use position `i` ke baare me ek aisa sawaal chahiye jiska answer `i` ke baayein se daayein jaate hue "nahi, nahi, …, nahi, haan, haan, …, haan" ho. Yahan sawaal hai "kya batch `i` kharaab hai?". Shift ke dauraan machine khud theek nahi hoti, to ek baar answer haan hua, to haan hi rehta hai. Aise sawaal ko hum **monotone** kehte hain.

Statement ko tod kar dekho:

- **Har shift alag hai.** `t` reports hain, aur har ek ko apni answer line milti hai.
- **Report me zyada se zyada ek badlaav hai.** Saare `G`, phir saare `B`. Koi bhi block khaali ho sakta hai.
- **Hume pehla `B` chahiye**, wo jagah jahan answer nahi se haan badalta hai.
- **Numbers 1 se shuru hote hain.** Hamari strings index 0 se shuru hoti hain, to hum index plus 1 print karte hain.
- **Koi `B` nahi matlab -1.**

Hal ka dhaancha:

```
t reports of G...GB...B -> one position (or -1) per report
```

### Input ke sawaal

- Ek report kitni lambi? **500000 letters tak**, aur saari reports milkar zyada se zyada 500000 letters. To sab padhna sasta hai, aur scan bhi. Hum wapas aayenge ki phir bhi binary search kyun karte hain.
- Kitni shifts? **10000 tak.** Unme se bahut chhoti hain, to code ko har shift ke liye apne variables reset karne chahiye.
- Kya shape ka vaada hai? **Haan.** Input me kabhi `B` ke baad `G` nahi aata. Hamari search is vaade par tiki hai; `GBGB` jaisi report par wo koi bhi `B` position de sakti hai, aur "pehla `B`" sawaal ke liye scan chahiye hota.
- Kya 64-bit chahiye? **Nahi.** Positions zyada se zyada 500000 hain.

### Output ke sawaal

- Har shift ki ek line, order me.
- Answer 1 aur `n` ke beech hai, ya -1.

## Hal tak pahuncho

Chalo kuch reports haath se chalate hain.

**Example 1:** `GGGGGBBB` (indexes 0 se 7).

Beech wala, index 3, chuno. Wo `G` hai. Isse kya pata chalta hai? Uske pehle ka har batch pehle bana tha, jab machine abhi theek thi, to batches 0 se 3 saare `G` hain. Pehla `B`, agar hai, index 3 ke daayein hai. Ek check se hum aadhi report phenk dete hain.

Agla, indexes 4 se 7 ka beech wala index 5 hai. Wo `B` hai. Jab batch 5 bana tab machine pehle se tooti thi, to uske baad ka har batch bhi `B` hai. Par machine shayad **pehle** tooti ho. To pehla `B` index 5 hai ya uske baayein kuch. Hum 5 ko apna best guess rakhte hain aur indexes 4 se 4 dekhte hain.

Index 4 `G` hai. To pehla `B` 4 ke daayein hai. 5 aur 4 ke beech kuch nahi bacha: answer hamara best guess, index 5, hai, jo batch 6 hai.

**Kyun ye example?** Ye dono tarah ke check dikhata hai aur har ek kya rule out karta hai. `G` khud ko aur apne baayein sab kuch rule out karta hai. `B` apne daayein sab kuch rule out karta hai, **par khud ko nahi**: wo answer ho sakta hai.

**Example 2:** `GGGG`. Indexes 1, 2 aur 3 check hote hain; saare `G` hain. Har check daayein jaata hai, range khatam ho jaati hai, aur humne kabhi `B` nahi dekha. Answer -1 hai.

**Kyun ye example?** "Haan" block khaali hai. Jo program maan leta hai ki `B` hamesha hai wo yahan `n + 1` print karta hai, ya string ke end ke aage padhta hai.

**Example 3:** `BBB`. Index 1 `B` hai: yaad rakho, baayein dekho. Index 0 `B` hai: yaad rakho, baayein dekho. Kuch nahi bacha. Answer index 0, batch 1, hai.

**Kyun ye example?** "Nahi" block khaali hai. Ye ek bahut aam galti bhi pakadta hai: pehle dekhe gaye `B` par ruk jaana. Wo batch 2 print karta, aur batch 2 kharaab hai, par wo **pehla** kharaab batch nahi.

**Example 4, index 0 se poora haath ka run:** sample 3, `GGGGGGGGGB`, 10 batches. Har round ke liye `lo`, `hi`, `mid`, letter aur `ans` likho:

- `lo = 0, hi = 9`: `mid = 4`, letter `G`. 4 tak sab achha: `lo = 5`. `ans = -1`.
- `lo = 5, hi = 9`: `mid = 7`, letter `G`: `lo = 8`. `ans = -1`.
- `lo = 8, hi = 9`: `mid = 8`, letter `G`: `lo = 9`. `ans = -1`.
- `lo = 9, hi = 9`: `mid = 9`, letter `B`. Save karo: `ans = 9`, aur baayein dekho: `hi = 8`.
- `lo = 9 > hi = 8`: ruko. `9 + 1 = 10` print karo.

**Kyun ye example?** Answer bilkul aakhri batch hai, to search ko ek akele batch ki range, `lo = hi = 9`, bhi check karni hai. `while (lo < hi)` jaisa likha loop ek round pehle ruk jaata aur `B` kabhi nahi dekhta. Chaar checks ne use dhoondha; scan ko das chahiye the.

Observations:

- `G` par check aur `B` par check alag jaankari dete hain. Search ko unhe alag treat karna chahiye.
- Answer hamesha aisi position hai jahan letter `B` hai aur usse pehle ka letter `G` (ya usse pehle koi letter nahi).
- "`x` se zyada nahi wala sabse bada price" ki tarah, hum koi value nahi dhoondh rahe. Hum do blocks ke beech ki **boundary** dhoondh rahe hain.

Ek galat raasta jo dekhne layak hai: "binary search ek `B` dhoondhti hai, phir baayein chalo jab tak pehle wala letter `G` na ho." Ye sahi hai, par 500000 letters ke `BBB…B` par chalna 250000 steps hai, to aadha karna bekaar gaya. Ilaaj ye hai ki kabhi `B` par mat ruko: uske baayein aadha karte raho.

### Brute force

Pehle batch se batches check karo aur pehle `B` par ruko:

```
for i in 0 .. n - 1:
    if s[i] == 'B': return i + 1
return -1
```

Ye sahi hai, aur yahan kaafi tez bhi hai, kyunki poora input sirf 500000 letters hai. To aur kuch kyun seekhein?

Kahani phir se dekho. Asli factory floor par supervisor ko bani banaayi string nahi milti. "Batch `i` check karna" matlab us batch se ek bulb ladi test bench par le jaana, plug karna aur har bulb dekhna. Isme minute lagte hain, nanoseconds nahi. Scan `n` batches tak check karta hai: 500000 batches ki shift me 500000 tests. Binary search ko zyada se zyada 19 chahiye. **Jo naap maayne rakhta hai wo checks ki ginti hai**, aur wo scan ke liye O(n) hai aur aadha karne ke liye O(log n).

Isko numbers me dekho. 500000 batches ki shift me jahan machine end ke paas tooti, scan lagbhag 500000 bulb ladiyan test karta hai. Ek test par ek minute bhi ho, to ye lagbhag ek saal ka bench time hai. Binary search 19 ladiyan test karti hai, jo bees minute se kam hai. 8 batches ki shift me fark chhota hai, 8 tests banaam 4, aur yahi seedha saar hai: chhote inputs ke liye aadha karna maayne nahi rakhta, aur bade inputs ke liye bahut zyada rakhta hai, kyunki `log n` itna dheere badhta hai. Shift ko 10^6 batches tak dugna karna bas ek aur check jodta hai.

Yahi shape un jagahon par lautti hai jahan check sach me mehnga hai: wo pehla commit dhoondhna jisne build toda (`git bisect` theek yahi karta hai), wo pehla din jab sensor bigda, ya, is course me aage, wo sabse chhota answer jo aisa test paas kare jise chalne me O(n) lagta hai. Wahan scan bahut slow hai, aur yahi search raasta hai.

### Optimal

Chapter ka template use karo, pehle "haan" ki search, ab tak ke best guess ke liye ek variable `ans` ke saath:

```
lo = 0, hi = n - 1, ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if s[mid] == 'B':        // yes: the first B is mid or to its left
        ans = mid
        hi = mid - 1
    else:                    // no: the first B is to the right of mid
        lo = mid + 1
print ans + 1 if ans >= 0 else -1
```

Ye wahi loop hai jo lesson ki apni lower-bound search hai: "haan" par `mid` save karo aur baayein jaao; "nahi" par daayein jaao.

Ye sahi kyun hai? Invariant:

- **`lo` ke baayein har batch `G` hai.**
- **`hi` ke daayein har batch `B` hai, aur `ans` ab tak dekha gaya sabse baayein `B` hai** (ya -1 agar koi nahi dekha).

Shuru me dono seedhe sach hain. `mid` par `G` ka matlab `mid` tak sab `G` hai (monotone, baayein dekhte hue), to `lo = mid + 1` pehla niyam bana rehne deta hai. `mid` par `B` ka matlab `mid` se aage sab `B` hai (monotone, daayein dekhte hue), to `hi = mid - 1` doosra niyam rakhta hai, aur `mid` ab tak dekha sabse baayein `B` hai, kyunki pehle dekha har `B` naye `hi` ke daayein tha. Range har round kam se kam 1 se chhoti hoti hai, to loop `lo = hi + 1` par khatam hota hai. Tab `lo` ke baayein sab `G` hai aur `lo` se aage sab `B`, to pehla `B`, agar hai, `lo` par hai. Kya `ans` me wahi hai? Aakhri baar jab `hi` hila, wo `mid` par `B` ke baad `mid - 1` par gaya, aur usi round ne `ans = mid` kiya. Kyunki `hi` `lo - 1` par khatam hota hai, wo `mid` theek `lo` hai. Agar `hi` kabhi nahi hila, to wo abhi bhi `n - 1` hai, to `lo = n`: har batch `G` hai, aur `ans` abhi bhi -1 hai.

Checks ki ginti: `n` batches ki range har check ke baad zyada se zyada `n / 2` reh jaati hai. `n = 500000` ke liye ye zyada se zyada 19 checks hain, kyunki 2^19 = 524288 500000 se zyada hai.

> **Note:** Har branch ko `mid` se **aage** jaana chahiye: `hi = mid - 1` ya `lo = mid + 1`. Agar tum `while (lo <= hi)` ke andar `hi = mid` likhte ho, to jab `lo == hi` aur wo batch `B` ho, `mid` phir `lo` ke barabar hai, `hi = mid` kuch nahi badalta, aur loop hamesha chalta rehta hai. `hi = mid` ek alag template, `while (lo < hi)`, ka hai; dono ko mix mat karo.

**Library ke saath.** Report ko numbers ki tarah socho: `G` 0 hai aur `B` 1. Tab report sorted hai, aur pehla `B` 1 ka `lower_bound` hai. Par letters ki tarah `'B'` `'G'` se chhota hai, to `GGGBB` letter order me sorted **nahi** hai, aur string par `lower_bound(s.begin(), s.end(), 'B')` galat position deta hai. Tumhe ek comparator chahiye hoga jo `G` ko `B` se pehle rakhe. Python me `s.find('B')` ek scan hai. Ye aisa case hai jahan sahi library call dhoondhne se loop khud likhna simple hai, aur ye dikhata hai ki tum samajhte ho binary search kyun chalti hai.

Teen wrong solutions jinke khilaaf hum test karte hain:

1. **Pehle dekhe `B` par ruk jaana.** Ye problem ko "koi bhi `B` dhoondho" maanta hai. `BBB` par ye 2 print karta hai.
2. **`while (lo <= hi)` ke andar `hi = mid`.** Ek kabhi na khatam hone wala loop, jise judge time limit exceeded batata hai, har us report par jisme `B` hai.
3. **Loop ke baad `lo + 1` print karna.** `lo` sach me pehle `B` par khatam hota hai, to jab bhi `B` ho ye sahi hai. Par `GGGG` par wo `n` par khatam hota hai aur -1 ki jagah 5 print karta hai.

## Code likho

Pehle sanity checks:

- Kya `lo`, `hi` aur `ans` **har** shift ke liye reset hote hain?
- `B` par: `ans = mid`, phir `hi = mid - 1`. `G` par: `lo = mid + 1`.
- Kya loop `while (lo <= hi)` hai?
- Kya answer `ans + 1` hai, aur jab `ans` abhi bhi -1 ho to -1?
- Kya string ek token ki tarah padhi jaati hai? Usme spaces nahi, to `cin >> s` aur tokenizer dono chalte hain.

C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int lo = 0, hi = n - 1;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] == 'B') {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(ans >= 0 ? ans + 1 : -1);
        out += '\n';
    }
    cout << out;
    return 0;
}
```

Wahi Java me. `charAt(mid)` ek letter padhta hai, aur answers ek `StringBuilder` me jaate hain:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(br.readLine().trim());
            String s = br.readLine().trim();
            int lo = 0, hi = n - 1;
            int ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (s.charAt(mid) == 'B') {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans >= 0 ? ans + 1 : -1).append('\n');
        }
        System.out.print(out);
    }
}
```

[[code-tabs]]

Search ki body kabhi input format nahi dekhti; wo sirf poochhti hai "kya batch `mid` kharaab hai?". Agar tum ye sawaal ek function `isBad(i)` me rakho, to wahi loop kisi bhi monotone sawaal ke liye chalta hai, chahe wo string padhe, test chalaye, ya number `i` ke baare me kuch calculate kare. Yahi aadat banaani hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur dekhte hain ki har shift me kaunse batches check hote hain.

[[visual:first-bad-batch-dry-run]]

Pehli shift me dekho ki batch 6 ka check `B` paata hai, aur search **nahi** rukti: wo batch 5 bhi check karti hai, ye pakka karne ke liye ki machine pehle nahi tooti. Teesri shift me batches 2 aur 1 ke checks dono `B` hain; sirf doosra answer hai.

**Time complexity:** har shift par O(log n) checks, `n = 500000` ke liye zyada se zyada 19. Input padhna O(sum of `n`) hai, to poora program O(sum of `n`) hai, scan jitna hi. Binary search yahan checks bachaati hai, reading nahi. Brute force har shift par O(n) checks use karta hai.

**Space complexity:** ek baar me ek report ke liye O(n).

**Apna code check karo.** Length 1 se 10 tak ki har report banao (length `n` ki sirf `n + 1` reports hain: badlaav `n + 1` jagahon me se kahin bhi ho sakta hai) aur apni search ko scan se compare karo. Kul 65 cases hain, aur ye is problem ka har off-by-one pakad leta hai.

Tests jo edge cases cover karte hain:

- 1 batch, achha aur kharaab.
- Saare `G` (answer -1) aur saare `B` (answer 1), 2 letters se 500000 letters tak.
- Sirf aakhri batch kharaab, aur sirf pehla batch achha.
- Badlaav theek beech me, uske theek baayein aur theek daayein.
- Ek test me 10000 chhoti shifts, to har baar variables reset hone chahiye.
- 500000 `B` letters ki report, pehle-`B`-par-rukne ki galti aur kabhi na khatam hone wale loop par nishana.

Aam galtiyan:

- Pehle check kiye `B` par ruk jaana.
- `lo <= hi` ke saath `hi = mid`: kabhi na khatam hone wala loop.
- Saare-`G` wali report handle na karna.
- 0-based index print karna.
- Shifts ke beech `ans` reset karna bhool jaana.
- Default letter order wali library search use karna, jahan `B` `G` se pehle aata hai.

Interview follow-ups:

- **Agar report `B…BG…G` hoti, pehle kharaab phir achhe?** Tab "kya batch `i` achha hai?" monotone sawaal hai; pehle `G` ki search karo, aur aakhri `B` uske theek pehle hai.
- **Agar har check ek ghante ka hota?** Tab checks ki ginti hi sab kuch hai: 500000 tak ki jagah 19 ghante. Ye theek `git bisect` hai.
- **Agar tum parallel me, ek saath `k` batches check kar sakte?** Har round me range ko `k + 1` hisson me baanto; tumhe lagbhag `n` ka base `k + 1` wala `log` rounds chahiye.
- **Agar string hoti hi nahi, sirf ek judge jisse tum zyada se zyada 20 baar poochh sako "kya batch `i` kharaab hai?"** Ye ek interactive problem hai. Wahi loop bina badle chalta hai: `s[mid] == 'B'` ki jagah judge se sawaal rakho, aur 500000 batches ke liye 19 sawaal hamesha kaafi hain.
- **Agar vaada toot sakta (kisi `B` ke baad `G`)?** Tab sawaal monotone nahi, binary search galat answer de sakti hai, aur tumhe scan karna padega. Aadha karne se pehle hamesha check karo ki haan/nahi wali shape sach me hai.

**Revision card:** jo haan/nahi sawaal ek baar badalta hai use binary search kar sakte ho; "haan" par `mid` save karo aur baayein jaao, "nahi" par daayein; `ans` -1 se shuru; har move `mid` se aage jaata hai.

**Binary search ko order chahiye, numbers nahi: jo bhi sawaal theek ek baar nahi se haan me badalta hai use aadha kiya ja sakta hai.**
