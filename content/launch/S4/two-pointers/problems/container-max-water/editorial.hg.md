## Samasya

**Ek line me 1 metre ki doori par khade khambon ki oonchaiyan `h[1..n]` di hain. 2 khambe `l < r` aise chuno ki `(r - l) · min(h[l], h[r])`, yaani unke beech ki chadar jitna paani ka side area rok sakti hai, sabse bada ho. Wo sabse bada area print karo.**

```
Input:
6
3 8 1 2 8 4

Output:
24
```

Khambe 2 aur 5 dono 8 metre oonche hain aur 3 metre door khade hain, to wo `3 · 8 = 24` rokte hain. Sabse chaudi jodi, khambe 1 aur 6, sirf `5 · min(3, 4) = 15` rokti hai: wo chaudi hai, par khamba 1 chhota hai aur paani 3 metre par uske upar se beh jaata hai.

## Samasya samjho

Turant code par mat koodo. Formula chhota hai, par isme 2 taakatein chhupi hain jo ulti dishaon me kheenchti hain, aur poori problem inhe santulit karne ki hai.

- **Chaudai `r - l`.** Door ke khambe chauda tank banaate hain. Sabse chaudi jodi hamesha khamba 1 aur khamba `n` hai.
- **Oonchai `min(h[l], h[r])`.** Paani sirf 2 khambon me se **chhote** wale tak chadhta hai. 1 metre ke khambe ke saath 9 metre ka khamba 1 metre gehra paani rokta hai. Lambe khambe ki faltu oonchai bekaar jaati hai.
- **Beech ke khambe nahi ginte.** Chadaren sirf khamba `l` aur `r` par latakti hain. Beech ka lamba khamba paani nahi uthata, aur beech ka chhota khamba paani nahi bahaata.

Aakhri baat zaroori hai. Ye wo problem **nahi** hai jisme paani bahut si deewaron ke beech ke gaddhon me bharta hai (wo `trapped-rainwater-two-ptr` hai, agli problem). Yahan theek 2 khambe tank banaate hain, aur line ka baaki hissa nazarandaaz hota hai.

To hume aisi jodi chahiye jo chaudi bhi ho aur oonchi bhi, aur aamtaur par koi jodi dono me best nahi hoti. Jawab ek sauda hai, aur hume har jodi aazmaaye bina sabse achha sauda dhoondhna hai.

> **Note:** Interview me code karne se pehle formula apne shabdon me dohrao: "chaudai guna chhoti oonchai, aur beech ke khambe nazarandaaz". Is problem ke aadhe galat hal ek alag padhaai se aate hain: kuch log har gap ka paani jodte hain, kuch sochte hain ki beech ke khambe chadar rok dete hain. Ek line ki jaanch poori koshish bacha leti hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and h[1..n] -> look at some pairs (l, r) cleverly -> keep the largest (r - l) * min(h[l], h[r]) -> print it
```

### Input ke sawaal

- Kitne khambe? **2 se 2 · 10^5 tak.** To hamesha kam se kam 1 jodi hai.
- Khamba kitna ooncha ho sakta hai? **0 se 10^9 tak.** 0 oonchai allowed hai: thoonth kisi ke saath paani nahi rokta.
- Kya oonchaiyan sorted hain? **Nahi.** Wo line ke kram me aati hain, aur wo kram maayne rakhta hai, kyunki chaudai positions ki doori hai.
- Kya oonchaiyan dohra sakti hain? **Haan.** Ek hi oonchai ke 2 khambe ek tie hain jise kaunsi taraf khiskaana hai ye tay karte waqt sambhaalna hoga.

### Output ke sawaal

- Kitne numbers? **Theek 1:** sabse bada area. Jodi print nahi karte.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab 1 ko chhodkar har khamba thoonth ho.
- Kitna bada ho sakta hai? Chaudai zyada se zyada `n - 1` hai, `2 · 10^5` se thoda kam, aur oonchai zyada se zyada `10^9`. Guna lagbhag `2 · 10^14` tak jaata hai. `int` sirf `2,147,483,647` tak rakhta hai, to **area ke liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Sample 3 ka `3 · 10^9` bhi `int` ke liye pehle se bada hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle khambon ki kuch lines dekhte hain.

**Example 1:** Sample 1, `h = 3 8 1 2 8 4` → `24`.

**Kyun ye example?** Best jodi, khambe 2 aur 5, na sabse chaudi jodi hai na padosiyon ki jodi. Isme ek tie bhi hai: khambe 2 aur 5 dono 8 metre ke hain. Aur iske dono siron par chhota khamba hai, jo theek wahi shakal hai jo laaparwaah pointer move ko bevakoof banaati hai.

**Example 2:** `h = 0 9 9 0` → `9`.

**Kyun ye example?** Dono siron ke khambe thoonth hain. Sabse chaudi jodi 0 rokti hai, aur jawab sabse patli tarah ki jodi hai, 2 padosi. Jo hal chaudai par zyada bharosa karta hai wo yahan fail hota hai.

**Example 3:** `h = 9 1 1 1 9` → `36`.

**Kyun ye example?** Yahan sabse chaudi jodi sach me best hai: siron par 2 lambe khambe, `4 · 9 = 36`. Beech ke khambe neeche hain, aur wo kuch nahi bigaadte, kyunki chadaren sirf siron par latakti hain. Koi bhi tareeka jab sire best hon tab unhe dhoondh paaye.

**Example 4:** `h = 1 2 3 4 5 6 7` → `12`.

**Kyun ye example?** Oonchaiyan sirf badhti hain. Sabse lamba khamba, khamba 7, sire par hai, aur best jodi khambe 4 aur 7 hai: `3 · 4 = 12`. Na sabse chaudi jodi (`6 · 1 = 6`) na 2 sabse lambe khambe (`1 · 6 = 6`) best hain. Best jodi beech ke rasta par baithi hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se, jodi-dar-jodi, hal karte hain. Khambon ke liye positions 1 se 6 lete hain, to chaudai bas positions ka antar hai.

- Khamba 1 khambe 2, 3, 4, 5, 6 ke saath: `1 · 3 = 3`, `2 · 1 = 2`, `3 · 2 = 6`, `4 · 3 = 12`, `5 · 3 = 15`. Ab tak best 15.
- Khamba 2 khambe 3, 4, 5, 6 ke saath: `1 · 1 = 1`, `2 · 2 = 4`, `3 · 8 = 24`, `4 · 4 = 16`. Ab tak best 24.
- Khamba 3 khambe 4, 5, 6 ke saath: `1 · 1 = 1`, `2 · 1 = 2`, `3 · 1 = 3`.
- Khamba 4 khambe 5, 6 ke saath: `1 · 2 = 2`, `2 · 2 = 4`.
- Khamba 5 khambe 6 ke saath: `1 · 4 = 4`.

Ye 15 jodiyan hain, aur best 24 hai, khambe 2 aur 5 se.

Khambe 1 wali row dekho. Khamba 1 3 metre ooncha hai, to use lene wali **har** jodi zyada se zyada chaudai · 3 rokti hai. Unme sabse chaudi, khambe 6 ke saath, 15 deti hai, aur khambe 1 wali har doosri jodi patli hai aur oonchi nahi. 15 pata chalne ke baad khambe 1 ki baaki 4 jodiyan samay ki barbaadi thin. Ye khayal yaad rakho; poora hal yahi hai.

Observations:

- **Har area chhote khambe se bandha hai.** Lambe khambe ko aur lamba karne se kuch nahi badalta.
- **Sabse chaudi jodi shuru karne ki sahaj jagah hai.** Chaudai `n - 1` wali ye akeli jodi hai. Har doosri jodi ko khoyi chaudai zyada oonchai se poori karni padti hai.
- **Chaudi jodi ko harane ke liye patli jodi ko zyada ooncha "chhota khamba" chahiye.** Andar jaate hue chaudai sirf ghatti hai, to jeetne ka ek hi tareeka hai: bada `min`.
- **Khambon ka kram maayne rakhta hai.** Oonchaiyan sort karne se positions mit jaayengi, aur chaudai positions se bani hai. To yahan aam "pehle sort karo" wala kadam nahi milta.

**Pehle ek galat raasta.** "Chaudai sabse bada factor hai, to pehla aur aakhri khamba hi jeetenge." Example 1 par ye `5 · min(3, 4) = 15` print karta hai. **Lekin ye galat jawab hai!** Jawab 24 hai. Example 2 par aur bura: jab jawab 9 hai tab ye `3 · 0 = 0` print karta hai. Sire ka chhota khamba sabse chaudi jodi bigaad deta hai. **Seekh: jab value 2 cheezon ka guna ho, to unme se sirf 1 ko sabse bada karna andaaza hai, hal nahi.**

**Doosra galat raasta.** "To 2 sabse lambe khambe le lo." Example 4 par 2 sabse lambe khambe 6 aur 7 hain, 1 metre door: `1 · 6 = 6`, aur jawab 12 hai. Ek aur roop har padosi jodi ko sabse chaudi jodi ke saath aazmata hai, ye sochkar ki jawab "bahut chauda" ya "bahut paas" hoga. Example 1 par wo zyada se zyada 15 dhoondhta hai. **Seekh: best jodi sauda ke beech me kahin bhi ho sakti hai. Hume aisa tareeka chahiye jo bahut si jodiyan dekhe, par saari nahi.**

### Brute force

Sabse seedha sahi idea: har jodi aazmao.

```
best = 0
for l = 1 .. n:
    for r = l + 1 .. n:
        best = max(best, (r - l) * min(h[l], h[r]))
print best
```

Ye saaf taur par sahi hai: jawab saari jodiyon par maximum hai, aur ye saari jodiyan dekhta hai. Isme 64-bit `best` aur 64-bit guna hai.

Kitna dheema hai? `n(n - 1) / 2` jodiyan hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` jodiyan hain. 10^9 simple steps per second par bhi ye 20 second hai, aur limit 1 second hai. Is brute force ka hamara C++ version sabse bade tests par lagbhag 15 second leta hai. Ye chhote tests check karne ke liye theek hai, bas.

Barbaadi kahan hai? Haath wale run me dekha: khambe 1 aur 6 ka area pata chalte hi khambe 1 ki saari patli jodiyan use nahi hara sakti, phir bhi brute force unme se har ek naapta hai. Doosre khambon ke saath bhi yahi baar baar hota hai.

### Optimal

Chalo us barbaadi ko ek niyam me badalte hain.

**Sabse chaudi jodi se shuru karo.** Baayin ungli `l` khamba 1 par aur daayin ungli `r` khamba `n` par rakho. `(r - l) · min(h[l], h[r])` naapo aur use `best` ki tarah yaad rakho.

**Ab poochho: kaunsa khamba phenk sakte hain?** Maano `h[l] < h[r]`, yaani baayan khamba chhota hai. Khamba `l` ko kisi khambe `j` ke saath lene wali har doosri jodi socho jahan `l < j < r`. Uski chaudai `j - l` `r - l` se chhoti hai. Uski oonchai `min(h[l], h[j])` zyada se zyada `h[l]` hai. To uska area

```
(j - l) * min(h[l], h[j])  <=  (j - l) * h[l]  <  (r - l) * h[l]  =  area(l, r)
```

**Khambe `l` ki har bachi jodi abhi naapi gayi jodi se buri hai.** (`r` ke aage ke khambon ke saath `l` ki jodiyan pehle hi phenki ja chuki hain, jaise aage dekhenge.) To khambe `l` ke paas dene ko kuch nahi bacha, aur hum baayin ungli khiskaate hain: `l = l + 1`.

Agar ulta `h[r] < h[l]` ho, to yahi tark daayin taraf chalta hai: khambe `r` ki har bachi jodi patli hai aur `h[r]` se oonchi nahi, to hum `r = r - 1` karte hain.

**Aur tie par, `h[l] = h[r]`?** Tab dono khambe "chhote wale" hain, aur tark kisi par bhi chalta hai: khambe `l` ki har bachi jodi ka area zyada se zyada `(j - l) · h[l] < (r - l) · h[l]` hai. To koi bhi ungli khiskaana surakshit hai. Hamara code tie par `r` khiskaata hai, par `l` khiskaane se bhi wahi jawab aata hai.

**Ungliyan milne tak dohraate hain.** Har kadam 1 khamba hamesha ke liye phenkta hai, to theek `n - 1` kadam hote hain.

Chalo Example 1, `h = 3 8 1 2 8 4`, positions 1 se 6 ke saath chalaate hain:

| kadam | l | r | h[l] | h[r] | chaudai | area | best | move |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 6 | 3 | 4 | 5 | 15 | 15 | `l` (3 < 4) |
| 2 | 2 | 6 | 8 | 4 | 4 | 16 | 16 | `r` (4 < 8) |
| 3 | 2 | 5 | 8 | 8 | 3 | 24 | 24 | `r` (tie) |
| 4 | 2 | 4 | 8 | 2 | 2 | 4 | 24 | `r` |
| 5 | 2 | 3 | 8 | 1 | 1 | 1 | 24 | `r` |

Ungliyan khambe 2 par milti hain, aur jawab 24 hai. Humne 15 ki jagah 5 jodiyan naapi. 2 · 10^5 khambon par hum `2 · 10^10` ki jagah lagbhag `2 · 10^5` jodiyan naapte hain.

Kadam 1 dekho. Khamba 1 chhota hai, to hum use turant chhod dete hain. Brute force ne khambe 1 par 5 jodiyan kharch ki; humne 1. Phir khambe 2 ke saamne khamba 6 chhota hai, aur hum use chhodte hain. Uske baad khamba 2 kabhi chhota nahi banta, to wo tika rehta hai jabki daayin ungli andar chalti hai.

**Teesra galat raasta, sabse aam.** Bahut log loop likhte hain aur **lambe** khambe wali ungli khiskaate hain, is ehsaas ke saath ki "lambe ne apna kaam kar diya". Example 1 par: kadam 1 `(1, 6)` hai, area 15; lamba khamba 6 hai, to `r` 5 par jaata hai. Phir `(1, 5)`: `4 · 3 = 12`; lamba khamba 5 hai, to `r` 4 par jaata hai. Phir `(1, 4)`: `3 · 2 = 6`, aur aise hi. Baayin ungli kabhi khambe 1, chhote wale, ko nahi chhodti, aur jawab 15 aata hai. **Lekin ye galat jawab hai!** Jawab 24 hai. Chhota khamba rakhne ka matlab hai uske baad har area uske 3 metre par atka hai jabki chaudai ghatti jaati hai. **Seekh: wo taraf chhodo jo jawab ko rokti hai. Chhota khamba bottleneck hai, to chhota khamba jaata hai.**

**Koi behtar jodi kyun nahi chhootti.** Chalo dhyaan se kehte hain, kyunki is chapter ka brief yahi maangta hai. Maano best jodi `(a, b)` hai, `a < b`. Ungliyan `l = 1 ≤ a` aur `r = n ≥ b` se shuru hoti hain, aur har kadam 1 ungli ko 1 andar khiskaata hai. Ungliyan milne se pehle unme se 1 apne target tak pehle pahunchegi. Maano baayin ungli `a` par pahunchti hai jab daayin ungli abhi kisi `r ≥ b` par hai. Uske baad baayin ungli `a` tabhi chhodti hai jab `h[a]` maujooda `r` ki oonchai se chhota ho. Agar `r = b`, to hum abhi best jodi naap rahe hain, to `best` use pa leta hai. Agar `r > b`, to kya daayin ungli ke `b` tak utarne se pehle baayin ungli `a` chhod sakti hai? `l` khiskaane wale kadam ko `h[a] < h[r]` chahiye (tie par hamara code `r` khiskaata hai). Par tab jodi `(a, r)` `(a, b)` se chaudi hai aur kam se kam utni oonchi, kyunki `min(h[a], h[r]) = h[a] ≥ min(h[a], h[b])`. To `area(a, r) > area(a, b)`, aur `(a, b)` best jodi thi hi nahi. Ye virodhabhaas hai. (Agar best area 0 hai, to dhoondhne ko kuch nahi: `best` 0 se shuru hota hai.) To jab tak `l = a`, sirf `r` khisakta hai, aur wo `r = b` tak utarta hai, jahan best jodi naapi jaati hai. Jahan daayin ungli pehle `b` par pahunchti hai wo case iska aaina hai. **Dono case me best jodi ungliyon ke uske aage nikalne se pehle naapi jaati hai.**

Yahi baat chhote me bhi keh sakte hain: har kadam 1 khambe ko uski saari bachi jodiyon ke saath hatata hai, aur humne dikhaya ki har hatayi gayi jodi kisi pehle naapi gayi jodi se behtar nahi. Jo jodi kabhi naapi nahi gayi wo hatayi gayi thi, to uski kabhi zaroorat nahi thi.

> **Note:** Niyam "chhota khamba khiskao" andaaze ka niyam nahi hai; iske peechhe inequality `(j - l) · min(h[l], h[j]) < (r - l) · h[l]` khadi hai. Jab bhi 2 pointers use karo, wo 1 line dhoondho jo batati hai ki jo taraf tum chhod rahe ho wo kabhi behtar jawab ka hissa kyun nahi ho sakti. Agar wo line nahi likh paate, to shayad tareeka galat hai.

**C++.**

```cpp
int l = 0, r = n - 1;
long long best = 0;
while (l < r) {
    long long area = (long long)(r - l) * min(h[l], h[r]);
    best = max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
}
```

Code 0-based indexes use karta hai, to khamba 1 `h[0]` hai aur chaudai ab bhi `r - l` hai. Cast `(long long)(r - l)` tabhi maayne rakhta hai jab `h` ek `int` array ho; hamara `h` pehle se `long long` hai, to guna dono tarah 64-bit hai, par cast iraada saaf karta hai.

**Java.**

```java
int l = 0, r = n - 1;
long best = 0;
while (l < r) {
    long area = (long) (r - l) * Math.min(h[l], h[r]);
    best = Math.max(best, area);
    if (h[l] < h[r]) l++;
    else r--;
}
```

Java me `int * int` `int` me hi nikalta hai aur `long` me store hone se pehle chupchaap wrap ho jaata hai. To `int` oonchaiyon ke saath `long area = (r - l) * Math.min(a, b)` phir bhi galat hai. Ya to oonchaiyan `long[]` me rakho, jaise yahan, ya guna karne se pehle 1 factor ko `long` me cast karo.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya hai? O(n log n) ka matlab aamtaur par sorting, par sorting positions mita deti hai, aur chaudai positions se bani hai. Binary search ko kuch monotone chahiye, aur `r` ke function ki tarah area monotone nahi. O(n) ka matlab har kadam par O(1) kaam ke saath 1 pass, jo theek 2 ungliyan deti hain: har kadam 1 khamba chhodta hai, kul `n - 1` kadam. O(n) se behtar nahi kar sakte, kyunki ek bhi khamba jise hum kabhi na dekhein ek dev ho sakta hai jo jawab badal de.

## Code likho

Code chhota hai; soch move ke niyam me hai. Pehle sanity checks:

- Kya ungliyan pehle aur aakhri khambe se shuru hoti hain, `l = 0` aur `r = n - 1`?
- Kya ungli khiskne se **pehle** area naapa jaata hai, taaki jodi `(l, r)` gini jaaye?
- Kya **chhote** khambe wali ungli khisakti hai? Tie par kya code theek 1 ungli khiskaata hai, taaki loop atak na sake?
- Kya loop ki shart `l < r` hai, taaki khamba kabhi khud se jodi na banaaye?
- Kya area 64 bits me nikaala jaata hai, sirf 64 bits me store nahi?
- Kya `best` 0 se shuru hota hai, jo surakshit hai kyunki har area kam se kam 0 hai?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 numbers hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class (ek `BufferedReader` aur `StringTokenizer`). Output ek hi number hai, to yahan print ki chinta nahi.

**Brute force ke saath test karo.** Pointer ke niyam par bharosa karne ka sabse achha tareeka stress test hai. Ek loop likho jo 0 se 5 oonchai wale 2 se 8 khambon ki random lines banaaye, dono programs chalaaye, aur pehle farak par ruk jaaye. Chhoti oonchaiyan bahut se ties deti hain, aur theek wahin pointer ka niyam aksar tootta hai. Stress loop "lamba khamba khiskao" wala bug kuch hi koshishon me pakad leta hai. Wo `int` overflow nahi pakdega, kyunki chhote inputs ke area chhote hote hain; uske liye jaan-boojhkar door khade lambe khambon wala test chahiye, aur hidden tests me ek hai.

[[code-tabs]]

C++ aur Java code kadam-dar-kadam milte hain: oonchaiyan padho, ungliyan dono siron par rakho, naapo, chhoti taraf khiskao, `best` print karo. C version wahi loop hai, haath se likhe `min` ke saath. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; hamara sabse bada area lagbhag `2 · 10^14` hai, to saade numbers surakshit hain.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. 2 ungliyan dekhte hain: har kadam 1 area naapta hai aur phir chhota khamba chhodta hai.

[[visual:rain-sheet-dry-run]]

Area 15, 16, 24, 4 aur 1 hain, aur `best` 24 par khatam hota hai. Pehle khamba 1 chhootta hai, phir daayin ungli khambe 6 se khambe 3 tak andar chalti hai jabki khamba 2 tika rehta hai.

**Time complexity:** O(n). Har kadam 1 ungli ko 1 position khiskaata hai, aur ungliyan `n - 1` positions door se shuru hoti hain, to loop theek `n - 1` baar chalta hai, har baar O(1) kaam. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^5` kadam hain, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** oonchaiyon ke alaava O(1): 2 ungliyan aur 2 numbers.

Dilchasp observations:

- **Bottleneck chhodo.** `min` se bandhe guna me chhoti taraf wo hai jo sudhar nahi sakti, to wahi phenkne layak hai.
- **2 pointers unsorted data par bhi chal sakte hain.** Chapter ke pehle examples ko sorted array chahiye tha. Yahan oonchaiyan bilkul sorted nahi. 2 pointers ko chalaane wali cheez ye saboot hai ki chhodi gayi taraf bekaar hai, sorted hona khud nahi.
- **Chaudai sirf ghatti hai.** Har kadam 1 metre chaudai khota hai, to naye best ke liye zyada ooncha chhota khamba chahiye. Isiliye loop chhote khambon ki lambi kataar bina keemat ke laangh sakta hai.
- **Ties nuksaan nahi karte.** Barabar oonchai par dono khambe bottleneck hain, aur kisi ko bhi chhodna surakshit hai.
- **Beech ke khambe formula nazarandaaz karta hai, loop nahi.** Loop phir bhi unhe sire ke ummeedwaar ki tarah dekhta hai; bas unki oonchai kisi me jodta nahi.

Humne kaise test kiya:

- Saari jodiyon wale brute force ne har chhota test check kiya.
- Dono siron par chhote khambe aur andar 2 lambe khambon wali lines lambe khambe ko khiskaana pakadti hain.
- Jin lines ki best jodi beech me hai (badhti oonchaiyan, spikes, pahaad) wo "sirf sabse chaudi jodi ya padosi" pakadti hain.
- 0 oonchai ke thoonth, siron par aur beech me, check karte hain ki ungliyan zero ke paar sahi khiskein.
- Jin lines me har khambe ki oonchai ek hai wo tie ka niyam check karti hain.
- 2 · 10^5 ki line ke dono siron par `10^9` ke 2 khambe lagbhag `2 · 10^14` ka area dete hain, jo `int` pakadta hai.
- 2 · 10^5 khambe saari jodiyon wale O(n^2) loop ko pakadte hain.

Aam galtiyan:

- Lambe khambe wali ungli khiskaana.
- Tie par dono ungliyan khiskaana (yahan sanyog se surakshit hai, par loop ki shart galat karke milne ki jagah laangh jaana aasan hai).
- `(r - l) * min(...)` 32 bits me nikaalna, chahe result 64-bit variable me store ho.
- `l <= r` use karna, jo khambe ko khud se jodta hai (area 0 hai, to yahan nuksaan nahi, par ye dagmagaate loop ki nishani hai).
- Ye sochna ki `l` aur `r` ke beech ke khambe paani rokte ya bahaate hain.

Is chapter ki judi problems: `trapped-rainwater-two-ptr` (bahut si deewaron ke har gaddhe me ruka paani, jahan beech ki deewarein maayne rakhti hain), `closest-pair-to-target` (sorted array par ulte siron ke pointers, jo taraf bahut chhoti ya bahut badi ho use khiskaana) aur `boats-of-two` (sabse bhaari ko sabse halke ke saath jodna, ek aur "jo taraf madad nahi kar sakti use chhodo" wala saboot).

Interview ke follow-ups:

- **Agar sirf area nahi, jodi bhi print karni ho?** Jab bhi `best` sudhre, `l` aur `r` yaad rakho. Agar kai jodiyan barabar hon, to poochho kaunsi chahiye, jaise sabse baayin.
- **Agar khambe 1 metre door nahi, balki badhte kram me di gayi positions `x[i]` par hon?** Chaudai ke liye `x[r] - x[l]` lo. Saboot nahi badalta, kyunki ungli andar khiskne par chaudai ab bhi ghatti hai.
- **Agar tank beech ke khambon se leak kare, yaani paani ka level `l` se `r` tak saare khambon ki sabse kam oonchai ho?** Tab beech ke khambe maayne rakhte hain, aur problem "histogram ka sabse bada rectangle" ban jaati hai, jo monotonic stack se O(n) me hal hoti hai.
- **Agar 3 khambe chunkar 2 tank agal-bagal bana sako?** 2 tank beech ka khamba baantte hain. Har beech ke khambe `m` ko aazmao, aur har taraf ke liye best saathi chahiye: ye mushkil problem hai, aur code se pehle charcha ke liye achhi.
- **O(n) sabse achha kyun hai?** Jo khamba tum kabhi na padho wo `10^9` ooncha ho sakta hai aur jawab badal sakta hai, to har khamba kam se kam ek baar padhna hi padega.

**Revision card:** ungliyan 2 siron par; `(r - l) · min(h[l], h[r])` naapo; chhote khambe wali ungli khiskao (tie: koi bhi); `n - 1` kadam, O(n); 64-bit area; lamba khamba kabhi mat khiskao.

**Jab 2 pointers chhoti taraf se bandhe guna ko dabaate hain, to chhoti taraf chhodo: wahi akeli hai jo kabhi behtar nahi kar sakti, aur kyun ye likhna hi tareeke ko surakshit banata hai.**
