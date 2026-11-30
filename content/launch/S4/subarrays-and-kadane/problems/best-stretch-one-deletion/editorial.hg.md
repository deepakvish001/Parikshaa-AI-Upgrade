## Samasya

**Ek line me `n` gaanon ke scores `a[1..n]` diye hain. Lagaataar gaanon ka ek block chuno aur uske andar se zyada se zyada 1 gaana kaato, is tarah ki kam se kam 1 gaana bache. Bache hue gaanon ka sabse bada possible jod print karo.**

```
Input:
5
3 -1 4 -9 6

Output:
12
```

Saare 5 gaane lo aur score -9 wala gaana kaato. Jo bachta hai wo `3 - 1 + 4 + 6 = 12` hai. Bina cut ke sabse achha block sirf 6 hai: ya to `3 - 1 + 4` ya akela aakhri gaana.

## Samasya samjho

Ye lesson wala maximum subarray sum hi hai, ek naye rule ke saath: **block me se 1 gaana kaata ja sakta hai**. Kuch bhi likhne se pehle pakka kar lete hain ki kya allowed hai aur kya nahi, kyunki ye problem zyaadatar chhote print ke baare me hai.

- **Block lagaataar hai.** Hum ek shuru ka gaana `l` aur ek aakhri gaana `r` chunte hain, aur block `l` se `r` tak ka har gaana hai. Hum gaane 1, 3 aur 5 chunkar baaki chhod nahi sakte. Wo subsequence hoga, subarray nahi.
- **Cut block ke andar hota hai.** `l..r` chunne ke baad hum 1 gaana `k` hata sakte hain, jahan `l ≤ k ≤ r`. `k` ke dono taraf ke gaane highlight me rehte hain. To ek cut concert ke 2 tukdon ko jod deta hai.
- **Cut optional hai.** Agar block me koi bura gaana nahi hai, to hum poora rakhte hain.
- **Kam se kam 1 gaana bachta hai.** 1 gaane wala block apna gaana nahi kho sakta, isliye highlight kabhi khaali nahi hota. Jab har score negative ho, tab yahi rule jawab tay karta hai.

Ye raha Sample 1 ek table me, un indexes ke saath jo hum code me use karenge (0-based, to gaana 1 index 0 hai):

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a | 3 | -1 | 4 | -9 | 6 |

Kuch candidate highlights aur unki values:

- Block `0..2` bina cut: `3 - 1 + 4 = 6`.
- Block `0..2` index 1 kaat kar: `3 + 4 = 7`.
- Block `0..4` index 3 kaat kar: `3 - 1 + 4 + 6 = 12`.
- Block `2..4` index 3 kaat kar: `4 + 6 = 10`.

Sabse achha 12 hai. Dhyaan do ki jeetne wale block me ek bura gaana hai jo hum rakhte hain (-1) aur ek bura gaana hai jo hum kaatte hain (-9). Ek cut sirf ek gaana hata sakta hai, to wo us sabse bure gaane par jaata hai jo achhe runs ke beech khada hai.

> **Note:** "Zyada se zyada 1 element delete karo" wale problems shabd "zyada se zyada" me 2 jaal chhupaate hain. Iska matlab 0 deletions bhi allowed hain, to seedha jawab bhi ek candidate hai. Aur iska matlab kabhi ye nahi ki block khaali ho sakta hai: interview me zor se bolo, "result me kam se kam 1 element rehta hai", aur check karo ki tumhara code isse sehmat hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[0..n-1] -> a few passes over the array -> print 1 number
```

### Input ke sawaal

- Kitne gaane? **1 se 10^5 tak.** 1 gaane ka concert allowed hai, aur tab kuch nahi kaata ja sakta.
- Score kitna bada? **-10^4 se 10^4 tak.** Ye 0 ho sakta hai, aur negative bhi.
- Kya har score negative ho sakta hai? **Haan.** Tab jawab bhi negative hai.
- Kya scores kisi tarah sorted hain? **Nahi.** Wo usi kram me aate hain jisme usne gaaye, aur wo kram bana rehna chahiye.

### Output ke sawaal

- Kya print karte hain? **1 number, value.** Block nahi, kaata hua gaana nahi.
- Kya jawab 0 ho sakta hai? **Haan,** jaise jab har score 0 ho.
- Kya ye negative ho sakta hai? **Haan.** Scores `-5 -2 -7` ke saath jawab -2 hai. Wahan 0 print karna classic galti hai: 0 ek khaali highlight ki value hogi, aur khaali highlight allowed nahi hai.
- Ye kitna bada ho sakta hai? Zyada se zyada `10^4 · 10^5 = 10^9`, jo 32-bit `int` me aata hai (`2,147,483,647` tak). Phir bhi hum C++ me `long long` aur Java me `long` use karte hain, kyunki iska kuch kharcha nahi aur ye `fwd[i - 1] + bwd[i + 1]` jaise jod ko safe rakhta hai agar limits kabhi badhein.

Ab hum task jaante hain. Chalo hal dhoondte hain.

## Hal tak pahuncho

Pehle kuch chhote cases haath se hal karte hain.

**Example 1:** `3 -1 4 -9 6` → `12`.

**Kyun ye example?** Isme 2 bure gaane hain, aur unme se sirf 1 kaatne laayak hai. -9 concert ko 2 achhe hisson me baant deta hai, `3 -1 4` (value 6) aur `6`. Use kaatne se dono jud kar 12 ban jaate hain. Uski jagah -1 kaatne se sirf 7 milta hai. To example dikhata hai ki cut 2 tukdon ko jodta hai, aur left wale tukde me abhi bhi ek bura gaana reh sakta hai.

**Example 2:** `-5 -2 -7` → `-2`.

**Kyun ye example?** Koi gaana nahi jama. Sabse achha highlight -2 wala akela gaana hai. Cut kabhi madad nahi karta: 2 gaanon ke block se kaatne par 1 gaana bachta hai, jo us 1 gaane ko hi block lene se behtar nahi. Aur jawab 0 nahi hai, kyunki highlight me ek gaana rehna chahiye.

**Example 3:** `2 3 1 4` → `10`.

**Kyun ye example?** Kaatne ko kuch bura nahi hai, to sabse achha bina cut ke poora concert hai. Ye check karta hai ki hum zabardasti cut nahi karte. Jo solution hamesha sabse chhota gaana hataata hai wo `10 - 1 = 9` print karega.

**Example 4:** `5 -1 -1 5` → `9`.

**Kyun ye example?** Achhe gaanon ke beech 2 bure gaane hain, aur hamare paas sirf 1 cut hai. -1 wale gaanon me se 1 kaatne par `5 - 1 + 5 = 9` milta hai. Bina cut ka seedha block 8 deta hai. To cut tab bhi madad karta hai jab wo gap ka har bura gaana nahi hata sakta.

Chalo Example 1 haath se karte hain, dheere aur imaandari wale tareeke se. Har block `l..r` ke liye poochhte hain: iski sabse achhi value kya hai? Agar kuch nahi kaatte, to ye sum hai. Agar 1 gaana kaatte hain, to block ka sabse chhota score kaatna chahiye, aur sirf tab jab wo score negative ho. To ek block ki sabse achhi value hai "sum, minus sabse chhota score agar wo negative ho aur block me 2 ya zyada gaane hon".

- `0..0`: sum 3. Value 3.
- `0..1`: sum 2, sabse chhota -1. Value 3.
- `0..2`: sum 6, sabse chhota -1. Value 7.
- `0..3`: sum -3, sabse chhota -9. Value 6.
- `0..4`: sum 3, sabse chhota -9. Value 12.
- `2..4`: sum 1, sabse chhota -9. Value 10.
- `4..4`: sum 6. Value 6.

Baaki blocks chhote hain. Sabse achha 12 hai, block `0..4` se jisme -9 kaata gaya.

Observations:

- **Ek fixed block ke liye sabse achha cut uska sabse chhota negative score hai.** Isse brute force aasaan ho jaata hai: har block try karo aur uska sum aur minimum rakho.
- **Index `k` par cut highlight ko ek left tukde me baant deta hai jo `k - 1` par khatam hota hai aur ek right tukde me jo `k + 1` se shuru hota hai.** 2 tukde ek doosre ko affect nahi karte. Total ko sabse bada banane ke liye har tukda apne aap me sabse bada hona chahiye.
- **"`k - 1` par khatam hone wala sabse achha block" theek wahi hai jo Kadane compute karta hai.** Ye index `k - 1` par lesson ki `cur` value hai.
- **"`k + 1` se shuru hone wala sabse achha block" right se chalaaya gaya Kadane hai.** Wahi rule, doosri disha me.

**Pehle ek galat mod.** Lesson ka Kadane 1 pass me sabse achha block dhoondta hai. Ek natural idea hai: wo block dhoondo, phir uska sabse chhota score kaato. Example 1 par Kadane value 6 wala block `0..2` dhoondta hai (ya index 4 wala akela 6, wo bhi 6). `0..2` se -1 kaatne par 7 milta hai. **Par ye galat jawab deta hai!** Jawab 12 hai. Cut wala sabse achha block, `0..4`, bina cut ke value 3 rakhta hai, to Kadane use candidate ki tarah dekhta bhi nahi. **Seekh: bina cut ka sabse achha block aur cut ke saath sabse achha block bilkul alag blocks ho sakte hain. Jo rule block ki value badalta hai use search ka hissa hona chahiye, baad me ki gayi marammat nahi.**

**Doosra galat mod.** Koi 2 running values ke saath 1-pass version likhta hai, `keep` (yahan khatam hone wala sabse achha block, bina cut) aur `drop` (yahan khatam hone wala sabse achha block, 1 gaana kaat kar), aur pehle gaane ke liye `drop` ko 0 se shuru karta hai, ye soch kar ki "agar pehla gaana kaata, to sum 0 hai". Example 2 par ye 0 print karta hai. **Par ye galat jawab deta hai!** Jawab -2 hai. 1 gaane ka block jiska akela gaana kaat diya gaya ek khaali highlight hai, aur statement ise mana karta hai. **Seekh: jab koi running value shuru karo, poochho ki wo kis asli choice ko darshaati hai. Agar koi asli choice wo value nahi deti, to shuruaat galat hai.** Is 1-pass version ki sahi shuruaat par hum ant me wapas aayenge.

### Brute force

Har block try karo, jaise haath wale run me. Ek fixed start `l` ke liye `r` ko right ki taraf badhao aur 2 running values rakho: `a[l..r]` ka sum aur `a[l..r]` ka sabse chhota score. Har step dono ko O(1) me update karta hai.

```
best = a[0]
for l = 0 .. n-1:
    sum = 0, low = +infinity
    for r = l .. n-1:
        sum += a[r]
        low = min(low, a[r])
        cand = sum
        if r > l and low < 0: cand = sum - low
        best = max(best, cand)
print best
```

Check `r > l` "kam se kam 1 gaana bachta hai" wala rule hai: 1 gaane ka block kabhi nahi kaata jaata. Check `low < 0` "cut optional hai" hai: hum sirf wahi gaana kaatte hain jo total ghataata hai. `best` ek asli value, `a[0]`, se shuru hota hai, 0 se nahi.

Kya ye sahi hai? Har highlight koi block `l..r` hai jisme zyada se zyada 1 gaana kaata gaya, aur us block ke liye hum sabse achha possible cut lete hain. To hum har legal highlight ko uske sabse achhe roop me dekhte hain.

Ye kitna dheema hai? `n(n + 1) / 2` blocks hain. `n = 10^5` ke liye ye lagbhag `5 · 10^9` blocks hain, har ek me kuch operations. Hamari machine par C++ version sabse bade tests par lagbhag 4.6 seconds leta hai, 1 second ki limit ke saamne. Chhote tests ke liye ye phir bhi achha checker hai, aur isi se hum compare karte hain.

Barbaadi kahan hai? Har start `l` ke liye hum concert ka poora baaki hissa dobara chalte hain. Unme se zyaadatar blocks bekaar hain, aur jo blocks maayne rakhte hain wo apne tukde share karte hain. Hamein har cut position ko ek baar dekhne ka tareeka chahiye.

### Optimal

Problem ko ulta karo. "Pehle block chuno, phir cut chuno" ki jagah kaho **"pehle cut chuno"**.

**Case 1: koi cut nahi.** Tab highlight ek seedha block hai, aur sabse achha seedha Kadane hai. Maan lo `fwd[i]` us block ka sabse achha sum hai jo **index `i` par khatam hota hai**:

```
fwd[0] = a[0]
fwd[i] = max(a[i], fwd[i - 1] + a[i])
```

Ye lesson ka "naya shuru karo ya aage badhao" rule hai. Bina cut ka sabse achha block sabse bada `fwd[i]` hai.

**Case 2: index `k` kaato.** Highlight ek left tukda `a[l..k-1]` aur ek right tukda `a[k+1..r]` hai. Agar cut block ke kinaare par hai (`k = l` ya `k = r`), to ek tukda khaali hai, aur highlight asal me ek seedha block hai jo Case 1 pehle se cover karta hai. To hamein sirf wo cuts chahiye jinme dono tukde non-empty hon, yaani `1 ≤ k ≤ n - 2`.

Left tukda `k - 1` par khatam hona chahiye, aur aisa sabse achha tukda `fwd[k - 1]` value rakhta hai. Right tukda `k + 1` se shuru hona chahiye. Maan lo `bwd[i]` us block ka sabse achha sum hai jo **index `i` se shuru hota hai**, jo right end se chalaaya gaya Kadane hai:

```
bwd[n - 1] = a[n - 1]
bwd[i] = max(a[i], bwd[i + 1] + a[i])
```

2 tukde alag-alag chune jaate hain, to cut `k` ke saath sabse achha highlight `fwd[k - 1] + bwd[k + 1]` hai.

**Jawab** in sab me sabse bada hai:

```
answer = max( max over i of fwd[i],  max over 1 ≤ k ≤ n - 2 of fwd[k - 1] + bwd[k + 1] )
```

Chalo table ke saath Example 1 chalte hain:

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a | 3 | -1 | 4 | -9 | 6 |
| fwd | 3 | 2 | 6 | -3 | 6 |
| bwd | 6 | 3 | 4 | -3 | 6 |

Har value kaise aati hai:

- `fwd[1] = max(-1, 3 - 1) = 2`: aage badhao. `fwd[2] = max(4, 2 + 4) = 6`: aage badhao. `fwd[3] = max(-9, 6 - 9) = -3`: aage badhao, jabki result negative hai, kyunki -3 akele -9 se behtar hai. `fwd[4] = max(6, -3 + 6) = 6`: yahan dono barabar hain, aur naya shuru karna utna hi achha hai jitna aage badhana.
- Right se: `bwd[4] = 6`, `bwd[3] = max(-9, -9 + 6) = -3`, `bwd[2] = max(4, 4 - 3) = 4`: naya shuru karo, peeche wala -3 sirf nuksaan karega. `bwd[1] = max(-1, -1 + 4) = 3`, `bwd[0] = max(3, 3 + 3) = 6`.

Cuts:

- Index 1 kaato: `fwd[0] + bwd[2] = 3 + 4 = 7`.
- Index 2 kaato: `fwd[1] + bwd[3] = 2 + (-3) = -1`. Achha gaana kaatna bura idea hai, aur formula ye dikhata hai.
- Index 3 kaato: `fwd[2] + bwd[4] = 6 + 6 = 12`.

Sabse bada `fwd[i]` 6 hai, aur sabse badi cut value 12. Jawab 12 hai, haath wale run jaisa.

Example 2, `-5 -2 -7`: `fwd = -5 -2 -7`, `bwd = -5 -2 -7`. Akela andar wala cut index 1 hai: `fwd[0] + bwd[2] = -5 + (-7) = -12`. Sabse bada `fwd[i]` -2 hai. Jawab -2 hai. Kyunki har value ek asli block se aati hai, jawab kabhi khaali highlight wala 0 nahi ho sakta.

Example 4, `5 -1 -1 5`: `fwd = 5 4 3 8` aur `bwd = 8 3 4 5`. Index 1 kaato: `fwd[0] + bwd[2] = 5 + 4 = 9`. Index 2 kaato: `fwd[1] + bwd[3] = 4 + 5 = 9`. Sabse bada `fwd[i]` 8 hai. Jawab 9 hai. Dono cuts barabar hain, aur statement sirf value maangta hai, to tie se fark nahi padta.

> **Note:** Hum `k` par cut try karne se pehle kabhi check nahi karte ki `a[k]` negative hai ya nahi. Zaroorat hi nahi. Agar `a[k] ≥ 0`, to `fwd[k - 1] + bwd[k + 1]` zyada se zyada `fwd[k - 1] + a[k] + bwd[k + 1]` hai, jo ek seedhe block ki value hai, aur seedhe blocks pehle se Case 1 me hain. Bekaar cut kabhi jeet nahi sakta, to formula use khud hi chhaan deta hai.

**Ye sahi kyun hai?** Hamein 2 dishaayein chahiye.

1. **Har value jo hum compute karte hain ek asli highlight hai.** `fwd[i]` `i` par khatam hone wale ek asli block ka sum hai. `fwd[k - 1] + bwd[k + 1]` `k - 1` par khatam hone wale ek asli block, phir gaana `k`, phir `k + 1` se shuru hone wale ek asli block ka sum hai. Saath me wo 1 lagaataar block banaate hain jisme gaana `k` kaata gaya, aur kam se kam 2 gaane bachte hain. To jawab kabhi bahut bada nahi hota.
2. **Sabse achha highlight hamari compute ki gayi values me hai.** Sabse achha highlight lo. Agar usme cut nahi, to wo kisi `i` par khatam hone wala block hai, aur uski value zyada se zyada `fwd[i]` hai. Agar usme `k` par cut hai aur dono tukde non-empty hain, to uska left tukda `k - 1` par khatam hota hai aur zyada se zyada `fwd[k - 1]` hai, aur uska right tukda `k + 1` se shuru hota hai aur zyada se zyada `bwd[k + 1]` hai. Agar cut kinaare par hai, to wo seedha block hai. To jawab kabhi bahut chhota nahi hota.

Dono dishaayein milkar theek jawab deti hain.

**Ek tasveer jo madad karti hai.** Concert ko gaddhon wali sadak samjho. `fwd` left se aane wala driver hai jo har jagah yaad rakhta hai ki theek yahan khatam hone wala sabse achha sadak ka tukda kaunsa hai. `bwd` right se aane wala driver hai, jo wahi kaam karta hai. Cut 1 gaddhe ke upar ek pul hai. Har gaddhe ke liye left driver se poochho "iske theek pehle khatam hone wala sabse achha tukda" aur right driver se "iske theek baad shuru hone wala sabse achha tukda", aur 2 jawab jodo.

**Complexity boxes.** Brute force O(n^2) hai. Kya sorting madad kar sakti hai? Nahi: gaane concert ke kram me rehne chahiye, to sorting problem hi khatam kar deti hai. Kya Kadane ka ek akela pass ye kar sakta hai? Ek akela pass sirf yahan khatam hone wala sabse achha block jaanta hai, to apne aap wo cut ke baad aane wala hissa nahi dekh sakta. Hamara solution 3 passes karta hai: `fwd` ke liye left se right, `bwd` ke liye right se left, aur cuts par 1 pass. Ye O(n) hai, aur isse behtar nahi ho sakta, kyunki hamein kam se kam har score padhna hai.

## Code likho

Plan chhota hai, to code se pehle sanity checks dekh lete hain:

- Kya `fwd[0]` `a[0]` se aur `bwd[n - 1]` `a[n - 1]` se shuru hota hai, 0 se nahi?
- Kya `best` ek asli block value, `a[0]`, se shuru hota hai, 0 se nahi?
- Kya cut loop sirf `1 ≤ i ≤ n - 2` par chalta hai, taaki `fwd[i - 1]` aur `bwd[i + 1]` dono maujood hon? `n = 1` ya `n = 2` ke liye loop kuch nahi karta.
- Kya no-cut case `best` me shaamil hai, sirf cut values nahi?
- Kya values 64-bit hain, taaki 2 tukdon ka jod overflow na ho?

Ye raha C++ program, wahi jo code tabs me hai:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> fwd(n), bwd(n);
    fwd[0] = a[0];
    long long best = a[0];
    for (int i = 1; i < n; i++) {
        fwd[i] = max(a[i], fwd[i - 1] + a[i]);
        best = max(best, fwd[i]);
    }
    bwd[n - 1] = a[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        bwd[i] = max(a[i], bwd[i + 1] + a[i]);
    }
    for (int i = 1; i + 1 < n; i++) {
        long long joined = fwd[i - 1] + bwd[i + 1];
        best = max(best, joined);
    }
    cout << best << '\n';
    return 0;
}
```

Loop condition `i + 1 < n` wahi hai jo `i ≤ n - 2`. Ye is tarah likha hai taaki "`i` ke baad ek gaana hai" jaisa padha jaaye.

Aur Java program, line-ba-line wahi:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] fwd = new long[n], bwd = new long[n];
        fwd[0] = a[0];
        long best = a[0];
        for (int i = 1; i < n; i++) {
            fwd[i] = Math.max(a[i], fwd[i - 1] + a[i]);
            best = Math.max(best, fwd[i]);
        }
        bwd[n - 1] = a[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            bwd[i] = Math.max(a[i], bwd[i + 1] + a[i]);
        }
        for (int i = 1; i + 1 < n; i++) {
            long joined = fwd[i - 1] + bwd[i + 1];
            best = Math.max(best, joined);
        }
        System.out.println(best);
    }
}
```

Poore Java program ke neeche wali `In` class numbers ko `BufferedReader` aur `StringTokenizer` se padhti hai. `10^5` numbers ke saath `Scanner` bhi chal jaata, par bade inputs par wo itna dheema hai ki fark padta hai, isliye hum aadat banaye rakhte hain.

[[code-tabs]]

Saare 5 versions wahi 3 passes follow karte hain. Python wala `fwd` aur `bwd` ko lists ki tarah banata hai aur 2 arguments ke saath `max` use karta hai; `10^5` gaanon par wo 100 ms se kaafi kam me chalta hai. C version ek chhota `max2` helper likhta hai, kyunki C me `long long` ke liye `max` nahi hai. JavaScript version plain numbers use karta hai, jo lagbhag `9 · 10^15` tak har poore number ke liye exact hain, hamare sabse bade total `10^9` se kaafi upar.

**Memory ke baare me.** Hum `n` values ke 3 arrays rakhte hain. 64-bit values ke saath `n = 10^5` ke liye ye lagbhag 2.4 MB hai, limit se kaafi neeche. Tum `fwd` ko array ki tarah hata sakte ho agar cut pass ko `bwd` loop ke andar left values ki saved copy ke saath karo, par 3-pass version aankh se check karna aasaan hai, aur limit hamein jagah deti hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain `fwd` left se bharta hai, `bwd` right se bharta hai, aur phir har cut ek left tukde ko ek right tukde se jodta hai.

[[visual:one-cut-dry-run]]

`fwd` 3, 2, 6, -3, 6 banta hai aur `bwd` 6, 3, 4, -3, 6 banta hai. Cuts 7, -1 aur 12 dete hain, aur program 12 print karta hai.

**Time complexity:** O(n). `n` steps ke 3 passes hain, har step par O(1) kaam. `n = 10^5` ke liye ye lagbhag `3 · 10^5` simple steps hain, brute force ke lagbhag `5 · 10^9` ke saamne.

**Space complexity:** `a`, `fwd` aur `bwd` ke liye O(n).

Dilchasp observations:

- **"1 element kaato" ban jaata hai "ek prefix tukda aur ek suffix tukda jodo".** Cut position silaai ki jagah hai. Kai "1 cheez hatao" problems "theek pehle khatam hone wali sabse achhi cheez + theek baad shuru hone wali sabse achhi cheez" ban jaate hain.
- **Right se Kadane aaine me wahi rule hai.** `bwd[i] = max(a[i], bwd[i + 1] + a[i])` bilkul `fwd` jaisa padhta hai, `i - 1` ki jagah `i + 1` ke saath.
- **Block ke kinaare par cut koi cut hi nahi.** Isiliye cut loop index 0 aur index `n - 1` chhodta hai, aur isiliye `n ≤ 2` ko cut loop ki zaroorat nahi.
- **Bekaar cut khud chhan jaata hai.** Non-negative score kaatna use rakhne se kabhi behtar nahi, to formula ko `if (a[k] < 0)` ki zaroorat nahi.
- **Example 2 ki poori mushkil khaali highlight hai.** Har value jo hum compute karte hain ek asli block hai, to 0 tabhi aa sakta hai jab koi asli block 0 jode.

Humne kaise test kiya:

- Brute force, jo har block ko uske sum aur minimum ke saath try karta hai, ne har chhota test check kiya.
- 1 aur 2 gaanon ke concerts "kam se kam 1 gaana bachta hai" rule aur khaali cut loop check karte hain.
- Concerts jinme har score negative hai, saare `10^5` gaanon par `-10^4` samet, 0 wali shuruaat pakadte hain.
- "Achhe runs jo 1 ya 2 bure gaanon se bante hain" wale tests, chhote aur `10^5` gaanon par, "pehle Kadane, phir uska sabse chhota kaato" pakadte hain.
- Ek test jisme 2 mazboot runs door-door hain, 1 bahut bure gaane se jude, sabse achhe highlight ko aisa block banata hai jiska seedha sum chhota hai.
- Random scores wale `10^5` gaane O(n^2) brute force pakadte hain: wo 1 second ki limit ke saamne lagbhag 4.6 seconds chalta hai.
- Saare scores `10^4` par sabse bada jawab dete hain, `10^9`.

Aam galtiyaan:

- `best`, `fwd[0]` ya running "cut" value ko 0 se shuru karna. Jab har score negative ho, ye 0 print karta hai.
- Seedha Kadane chalana, phir uske dhoondhe block ka sabse chhota score kaatna.
- No-cut case bhool jaana aur sirf sabse bada `fwd[k - 1] + bwd[k + 1]` lena. `2 3 1 4` par ye ek achha gaana kaat kar 9 print karta hai.
- Cut loop ko 0 se `n - 1` tak chala kar `fwd[-1]` ya `bwd[n]` padhna.
- Hamesha ek gaana kaatna, tab bhi jab block me kaatne laayak koi na ho.

**1-pass version, aur uska jaal.** Tum left se right jaate hue 2 running values bhi rakh sakte ho: `keep`, yahan khatam hone wala sabse achha block bina cut, aur `drop`, yahan khatam hone wala sabse achha block theek 1 gaana kaat kar. Update ye hai:

```
drop = max(drop + a[i], keep)    // cut an earlier song, or cut song i itself
keep = max(a[i], keep + a[i])    // plain Kadane
best = max(best, keep, drop)
```

Kram maayne rakhta hai: `drop` ko purana `keep` use karna chahiye, `i - 1` par khatam hone wala sabse achha block, kyunki gaana `i` kaatne par theek wahi block bachta hai. Asli sawaal shuruaat ka hai. Pehle gaane par koi legal `drop` hai hi nahi: akela gaana kaatne se kuch nahi bachta. To `drop` ko "impossible" se shuru hona chahiye, 0 se nahi. C++ me "impossible" ke liye tum `LLONG_MIN` chahoge, par tab `drop + a[i]` overflow hota hai. Uski jagah `-10^18` jaisa safe sentinel use karo, ya loop aise shuru karo ki `drop` pehli baar index 1 par `keep` se set ho. Theek kiya hua version 3 passes jaise hi jawab deta hai, O(1) extra memory ke saath.

Is chapter ke related problems: `best-stretch-min-length-k` (length rule ke saath sabse achha block, phir se ek running prefix value se bana), `two-disjoint-best-stretches` (2 alag blocks, wahi left aur right Kadane arrays se hal) aur `flip-one-block-total` (block me ek alag 1-baar ka badlaav, minimum-sum Kadane se hal).

Interview follow-ups:

- **Agar tum `m` gaane tak kaat sako to?** `m + 1` running values rakho, "yahan khatam, `j` cuts ke saath" ke liye `best[j]`. Har step O(m) leta hai, to kul O(n · m).
- **Agar cut use karna zaroori ho to?** Tab kam se kam 2 gaanon ka block chahiye, aur no-cut case candidate nahi hai. Sirf 2 ya zyada gaanon wale blocks ki cut values lo, aur interviewer se tay karo ki `n = 1` par kya print karna hai.
- **Agar block aur kaata hua gaana bhi print karna ho to?** `fwd[i]` ke saath rakho ki uska block kahan shuru hota hai, aur `bwd[i]` ke saath ki uska block kahan khatam hota hai. Sabse achha cut `k` tab start `fwd[k - 1]` se aur end `bwd[k + 1]` se deta hai.
- **Agar concert ek gol ghera ho, to highlight aakhri gaane se pehle gaane tak lipat sake to?** Ise lesson ki circular trick ke saath milao: total minus sabse bura block, us case ka dhyaan rakhte hue jahan sab kuch le liya jaata hai.
- **Agar kaate gaye gaane ki jagah hatane ke bajaye ek fixed score `x` aa jaaye to?** Jod ban jaata hai `fwd[k - 1] + x + bwd[k + 1]`, aur ye tabhi madad karta hai jab `x > a[k]`.

**Revision card:** `fwd[i]` = `i` par khatam hone wala sabse achha block; `bwd[i]` = `i` se shuru hone wala sabse achha block; jawab = sabse bade `fwd[i]` aur andar ke `k` ke liye sabse bade `fwd[k - 1] + bwd[k + 1]` me se bada; O(n); asli values se shuru karo, kabhi 0 se nahi.

**Jab koi problem block se 1 element hatane de, to block dhoondhna band karo aur hataaye gaye element ko dhoondho: uske theek pehle khatam hone wala sabse achha tukda, plus uske theek baad shuru hone wala sabse achha tukda.**
