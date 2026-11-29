## Samasya

**Din ke times `h:m:s` ke roop me bina leading zeros ke likhe hain. Unhe sabse pehle se sabse baad tak print karo, har ek `HH:MM:SS` ke roop me, har hisse me 2 digits.**

```
Input:
5
10:0:0
9:30:15
9:5:0
23:59:59
0:0:7

Output:
00:00:07
09:05:00
09:30:15
10:00:00
23:59:59
```

Aadhi raat ke 7 second baad sabse pehla time hai. Phir 9 baje wale ghante ke 2 times aate hain: 9 ghante 5 minute, 9 ghante 30 minute se pehle. Phir 10 baje, aur din ka aakhri second. Output ke har hisse me 2 digits hain, to 9:5:0 09:05:00 ban kar print hota hai.

## Samasya samjho

Turant code par mat koodo. Input text hai, aur text ka order ka apna idea hota hai. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me jab input time, date ya version number ho, to poochho: "kya ye fixed width me likha hai?" Fixed width wala text aksar text ki tarah sahi sort hota hai. Uske bina wala text lagbhag kabhi nahi.

Statement ko tod kar dekho:

- **Ek time ke 3 hisse hain: ghante, minute aur second.** Ye `:` se alag hain.
- **Input me leading zeros nahi.** 5 minute `5` likha jaata hai, `05` nahi. To hisson me 1 ya 2 digits hain.
- **Saare times ek hi din ke hain.** "Aadhi raat ke baad, agla din" jaisa kuch nahi. 0:0:0 sabse pehla mumkin time hai.
- **Barabar times rakhe jaate hain.** Agar 12:0:0 par 2 trains aayin, to output me 12:00:00 2 lines par hai.
- **Output ka format fixed hai.** Har hisse me theek 2 digits, to har line me 8 characters.

Hal pata nahi, par dhaancha pata hai:

```
read n times -> put them in time order -> print each as HH:MM:SS
```

### Input ke sawaal

- Kitne times? **1 se 10^5 tak.**
- Hisson ki range kya hai? **Ghante 0 se 23, minute 0 se 59, second 0 se 59.**
- Kya koi hissa 0 ho sakta hai? **Haan.** Aadhi raat `0:0:0` hai.
- Kya same time ek se zyada baar aa sakta hai? **Haan.**
- Kya input hamesha sahi bana hai? **Haan.** Har line 2 colons se jude 3 whole numbers hai.
- Agar kisi line me leading zero hota, jaise `09:05:00`? **Yahan nahi ho sakta.** Par hamara hal phir bhi sahi rehta, kyunki wo har hissa number ki tarah padhta hai, aur number 05 bas 5 hai.

### Output ke sawaal

- Kitni lines? **`n`, har time ki ek,** barabar times samet.
- Line bilkul kaisi dikhti hai? **`HH:MM:SS`.** 9:5:0 09:05:00 ban jaata hai, aur 23:59:59 waisa hi rehta hai.
- Kya output unique hai? **Haan.** Barabar times same line print karte hain.

Ab 2 kaam pata hain: times ko sahi order me rakhna, aur sahi format me print karna. Chalo ek ek karke lete hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se order karte hain.

**Example 1:** `10:0:0, 9:30:15, 9:5:0, 23:59:59, 0:0:7` → `00:00:07, 09:05:00, 09:30:15, 10:00:00, 23:59:59`.

**Kyun ye example?** Isme 1 digit aur 2 digit wale ghante mile hain, aur 1 digit aur 2 digit wale minute bhi. Theek yahin text aur time me matbhed hai.

**Example 2:** `12:0:1, 12:0:0, 7:7:7, 12:0:0` → `07:07:07, 12:00:00, 12:00:00, 12:00:01`.

**Kyun ye example?** Isme 2 barabar times hain, aur 2 times jo sirf seconds me alag hain. Jo rule seconds bhool jaata hai, ya duplicates hata deta hai, wo yahan fail hota hai.

**Example 3:** `1:59:59, 2:0:0, 1:9:59` → `01:09:59, 01:59:59, 02:00:00`.

**Kyun ye example?** 1:59:59 aur 1:9:59 ka ghanta same hai, aur sirf minute, 59 aur 9, faisla karte hain. Text me "59" 5 se shuru hota hai, jo 9 se kam hai. Numbers me 9, 59 se kam hai.

Humne haath se kaise order kiya? Pehle ghante compare kiye. Ghante barabar the tabhi minute dekhe, aur wo bhi barabar the tabhi second. Ye wahi 3 level wala rule hai jaisa edges ko w, phir u, phir v se sort karna. Par yahan isse bhi aasaan tareeka hai.

Ghadi ko aadhi raat se seconds ka counter samjho. 9:5:0 matlab 9 ghante 5 minute, yani 9 · 3600 + 5 · 60 + 0 = 32700 seconds. 9:30:15 matlab 9 · 3600 + 30 · 60 + 15 = 34215 seconds. Pehle wale time ka number chhota hai.

Observations:

- Din ka har time 0 se 86399 tak 1 whole number hai. Ek din me 24 · 60 · 60 = 86400 seconds hote hain.
- Tab 2 times compare karna 2 numbers compare karna hai.
- Text, apne gayab zeros ke saath, sirf padhte aur print karte waqt maayne rakhta hai. Beech me hum number ke saath kaam karte hain.

### Brute force

Seedha tareeka phir wahi hai jo patton ke saath karte ho: sabse pehla time dhoondho, likh lo, hata do, dohraao.

```
while times are left:
    best = the first time left
    for each time t left:
        if t is earlier than best:     # hours, then minutes, then seconds
            best = t
    print best as HH:MM:SS and remove it
```

Ye sahi hai: har round wahi time print karta hai jo agla aana chahiye. Par ye lagbhag n · (n − 1) / 2 pairs compare karta hai. n = 10^5 par ye lagbhag 5 · 10^9 comparisons hain, jo C++ me seconds aur Python me minutes lete hain. Time limit 1 second hai.

> **Note:** Selection sort achha brute force hai kyunki use sahi likhna aasaan hai. Ise chhote inputs par asli hal jaanchne ke liye use karo, submit karne ke liye nahi.

### Optimal

Hum library sort lete hain, n = 10^5 par lagbhag n · log2(n) ≈ 1.7 · 10^6 comparisons. Humhe bas tay karna hai ki sort compare kya kare.

Pehle lalchane wala galat mod. Times pehle se strings hain. Har language strings sort kar sakti hai. To lines ko jaise hain waise sort kyun na karein, aur zeros sirf print karte waqt jodein? **Lekin ye galat jawab deta hai!** Strings character dar character compare hoti hain, baayein se, jaise dictionary me shabd. "10:0:0" aur "9:30:15" dekho. Pehle characters '1' aur '9' hain, aur '1' < '9'. To text sort 10:0:0 ko pehle rakhta hai, 9 baje wale ghante ke har time se pehle. Example 1 par text order ye hai:

```
0:0:7
10:0:0
23:59:59
9:30:15
9:5:0
```

Ye 5 me se 4 jagah galat hai. 9:30:15 aur 9:5:0 bhi ulte hain: "9:" ke baad text '3' ko '5' se compare karta hai, aur 30 minute ko 5 minute se pehle rakh deta hai. Text order time order se tabhi match karta hai jab har hisse ki width same ho.

**Ek baar parse karo, constructor me.** To hum har line ko padhte waqt number me badal dete hain, aur wo number ek chhote type me rakhte hain:

```cpp
struct Time {
    int sec;
    Time(int h, int m, int s) : sec(h * 3600 + m * 60 + s) {}
    bool operator<(const Time& o) const { return sec < o.sec; }
};
```

Java me phir record theek baithta hai: `record Time(int sec) implements Comparable<Time>`, jiska `compareTo` `Integer.compare(sec, o.sec)` return karta hai, aur ek chhota `static Time of(int h, int m, int s)` jo conversion karta hai.

Yahan `return sec - o.sec;` sach me safe hota, kyunki dono values 0 aur 86399 ke beech hain, aur unka farak overflow nahi ho sakta. Phir bhi reference `Integer.compare` leta hai. Jo aadat hamesha sahi hai wo us shortcut se behtar hai jise har baar jaanchna pade. Badi range wali agli samasya shortcut ko saza degi, jaise edge list wali samasya ne dikhaya.

Chalo poora Example 1 badalte hain. 10:0:0 36000 seconds hai. 9:30:15 34215 hai. 9:5:0 32700 hai. 23:59:59 23 · 3600 + 59 · 60 + 59 = 86399 hai, din ka aakhri second. 0:0:7 7 hai. Sort karne par numbers 7, 32700, 34215, 36000, 86399 hain. Ye bilkul expected order hai, aur 10 baje wala time ab saaf taur par dono 9 baje wale times ke baad hai.

Type kyun, jab wo sirf 1 `int` rakhta hai? Kyunki type batata hai ki number ka matlab kya hai. `Time` jaanta hai ki khud ko compare kaise kare, aur khud ko HH:MM:SS me print kaise kare. Koi `Time` ko trains ki ginti se mila nahi sakta, aur conversion theek 1 jagah likha hai, constructor me. C++ me type ka koi kharch nahi: `vector<Time>` har element ke liye utne hi 4 bytes leta hai jitne `vector<int>`.

Padhte waqt parse kyun, compare function ke andar kyun nahi? Sort compare function ko lagbhag 1.7 · 10^6 baar bulata hai, aur har baar 2 times compare hote hain. Agar compare function text parse karta, to wo 10^5 ki jagah lagbhag 3.4 · 10^6 strings parse karta. Kaam ek baar, object bante waqt, karna ek rakhne layak aadat hai.

**Number order kyun bachata hai?** Chalo prove karte hain. 2 times lo, (h1, m1, s1) aur (h2, m2, s2). Maan lo h1 < h2. Pehle time ka sabse bada number m1 = 59 aur s1 = 59 par hai:

```
t1 <= h1 * 3600 + 59 * 60 + 59 = h1 * 3600 + 3599 < (h1 + 1) * 3600 <= h2 * 3600 <= t2
```

To pehle wala ghanta hamesha chhota number deta hai, minute aur second kuch bhi hon. Ghante barabar hon to minutes ke liye bhi yahi tark chalta hai, kyunki s ≤ 59 60 se kam jodta hai. Aur dono barabar hon to seconds seedha faisla karte hain. Example 3 wala case dekho, jahan ghanta badalta hai: 1:59:59 3600 + 3540 + 59 = 7199 hai, aur 2:0:0 7200 hai. Ye 1 second door hain, aur order sahi hai. Number bilkul 3 level wale rule ki tarah compare hota hai. Wajah ye hai ki har hissa apne upar wale kadam ke size se neeche rehta hai: seconds 60 se neeche, minutes 60 se neeche.

**Print karna.** Sort ke baad har number wapas hisson me badla jaata hai:

```
hours   = sec / 3600
minutes = sec / 60 % 60
seconds = sec % 60
```

32700 ke liye: 32700 / 3600 = 9, phir 32700 / 60 = 545 aur 545 % 60 = 5, aur 32700 % 60 = 0. Ye 9, 5, 0 hai, jo 09:05:00 print hota hai.

Doosra galat mod yahan chhupa hai. Agar hisse seedhe `to_string` ya `+` se print karo, to phir 9:5:0 milta hai. Numbers sahi order me hain, par lines galat hain, aur exact checker unhe reject karta hai. Har hisse ko 2 digits chahiye. C me `%02d` likhte ho. C++ aur Java me references 2 digits haath se jodte hain: `'0' + part / 10`, phir `'0' + part % 10`. Isse `String.format` se bhi bachte hain, jo 3 · 10^5 baar bulane par dheema hai.

Teesra galat mod hai gayab level wala compare rule. Jo `compareTo` ghante aur minute jaanchta hai par seconds bhool jaata hai, wo kehta hai ki 12:0:1 aur 12:0:0 barabar hain. Tab Java ka stable sort unhe input order me rakhta hai, aur Example 2 12:00:01 ko 12:00:00 se pehle print karta hai. Ek number ke saath bhoolne ko koi level hi nahi.

**Input padhna.** C++ aur Java me references input byte dar byte padhte hain. Number digits ki ek line hai, aur baaki kuch bhi, space, newline ya `:`, use bas khatam kar deta hai. To `9:5:0` 3 numbers 9, 5 aur 0 ki tarah padha jaata hai, bina koi string banaye. C ya C++ me `scanf("%d:%d:%d", &h, &m, &s)` bhi chalta hai aur padhne me aasaan hai. Java me `line.split(":")` bhi chalta hai, par har line ke liye 3 nayi strings banata hai, kul 3 · 10^5 chhote objects. Is size par ye theek hai, bas bytes padhne se dheema.

**Barabar times.** 2 barabar times same line print karte hain, to farak nahi padta ki unme pehle kaun aaye. Yahan jo sort stable nahi, jaise `std::sort`, bilkul theek hai. Stability tabhi maayne rakhti hai jab barabar keys alag items ki ho sakti hain, jaise naam wali trains ki list me.

**Ek aur sahi tareeka.** Agar pehle har time ko leading zeros ke saath dobara likho, jaise "09:05:00", to saari strings ki width same ho jaati hai, aur text order time order ban jaata hai. Ye chalta hai, aur achha jawab hai. Par ab har comparison 8 characters tak dekhta hai, aur zeros jodne ke liye tum phir bhi har line parse karte ho. Number aasaan hai.

**Value ya reference.** C++ me `vector<Time>` numbers ko seedhe vector ke andar rakhta hai, aur `operator<` 2 `int` values compare karta hai. Java me `Time[]` heap par alag record objects ke references rakhta hai. Sort references move karta hai. 10^5 chhote objects ke liye ye kaafi tez hai. Agar Java me har bit ki speed chahiye, to seconds ko `int[]` me rakho aur us par `Arrays.sort` bulao, jo numbers ko khud sort karta hai.

**Python aur JavaScript.** Python reference saade `int` seconds ek list me rakhta hai aur use sort karta hai; `f"{x:02d}"` 2 digits print karta hai. JavaScript ka apna jaal hai: `[10, 9].sort()` `[10, 9]` deta hai, kyunki default sort **text ki tarah** compare karta hai, bilkul hamare galat mod jaisa. Reference `Int32Array` leta hai, jiska sort numbers compare karta hai.

## Code likho

Plan saaf hai. Code se pehle sanity checks:

- Kya har time padhte waqt **ek baar** seconds me parse hota hai?
- Kya type **number** se compare karta hai, text se nahi?
- Kya wapas conversion sahi hai: **sec / 3600, sec / 60 % 60, sec % 60**?
- Kya har hissa **2 digits** me print hota hai?
- Kya saare barabar times print hote hain?
- Kya input fast padha jaata hai aur output 1 string me banta hai? 10^5 lines ho sakti hain, lagbhag 900 KB output.

[[code-tabs]]

C++ aur Java code line by line same hai: 3 numbers padho, 1 `Time` banao, sort karo, har ek ko har hisse ke 2 digits ke saath likho. Dono readers `:` ko space ki tarah lete hain, to `9:5:0` bas 3 numbers 9, 5 aur 0 hai. C wahi struct `qsort` ke saath leta hai aur `%02d` se print karta hai.

> **Note:** "Kinaron par parse karo" rakhne layak rule hai. Input text ko padhte hi asli values me badlo, values ke saath kaam karo, aur unhe wapas text sirf print karte waqt banao.

## Jaancho aur seekho

Chalo code ko 4 arrivals par chalate hain: `10:5:0`, `9:45:9`, `10:0:30` aur `9:45:9`. Hum har time ka number banna, sort, aur har number ka line banna dekhte hain.

[[visual:clock-dry-run]]

10:5:0 36300 seconds banta hai, 9:45:9 35109, aur 10:0:30 36030. Doosra 9:45:9 phir 35109 hai. Sorted numbers 35109, 35109, 36030, 36300 hain. Ye 2 lines par 09:45:09, phir 10:00:30 aur 10:05:00 print hote hain. Text ki tarah "10:0:30" pehle aa jaata.

**Time complexity:** sort ke liye O(n log n), n = 10^5 par 2 `int` values ke lagbhag 1.7 · 10^6 comparisons, plus padhne aur print karne ke liye O(n).

**Space complexity:** times aur output ke liye O(n).

Dilchasp observations:

- **Format aur value 2 alag cheezein hain.** "9:5:0" aur "09:05:00" same time hain. Value se sort karo, format me print karo.
- **Chhota type sirf 1 field bhi rakh sakta hai.** Uska kaam us field ko matlab, compare rule aur print ka tareeka dena hai.
- **Text dictionary ki tarah sort hota hai.** Naamon ke liye ye sahi hai, aur alag widths wale numbers ke liye galat.

Humne kaise test kiya:

- Brute force ne, jo (ghante, minute, second) ek level ek baar compare karta hai, har chhota test jaancha.
- 1 aur 2 digit wale ghante, minute aur second wale tests text sort pakadte hain.
- Sirf seconds me alag times wale tests bina seconds ka compare rule pakadte hain. Har output line leading zeros jaanchti hai.
- 10^5 times wale 3 bade tests, jinme ek me sirf 4 alag times hain, speed aur barabar times jaanchte hain.

Aam galtiyan:

- Input lines ko text ki tarah sort karna.
- 09:05:00 ki jagah 9:5:0 print karna.
- `compareTo` me seconds bhool jaana.
- Compare function ke andar text ko baar baar parse karna.
- JavaScript me numbers par bina compare function ke `.sort()` bulana.

Is chapter ki related samasyayein: `edge-list-sort` (usi tarah ka rule, `operator<` me 3 levels ki tarah likha) aur `fraction-ladder` (ek type jiska compare rule exact whole numbers me rehna chahiye).

Interview follow-ups:

- **Kya O(n log n) se tez ho sakta hai?** Haan. Sirf 86400 mumkin values hain. 86400 counters ke array me gino ki har value kitni baar aayi, phir array ko 0 se 86399 tak chalo aur har value utni baar print karo jitni baar gini gayi. Ye counting sort hai, O(n + 86400).
- **2 trains ke beech sabse lamba intezaar kitna hai?** Sort karo, phir padosiyon ka farak dekho: sabse bada `t[i + 1] − t[i]` jawab hai. Seconds numbers hon to farak bas ek minus hai.
- **Agar log kai dinon ka ho, aage day number ke saath?** Day ko sabse upar ka level banao: sec = day · 86400 + h · 3600 + m · 60 + s. 10^5 dinon tak ye 8.6 · 10^9 ke paar jaata hai, to `long long` / `long` chahiye.
- **Agar timetable ko dikhana ho ki har time par kitni trains aayin?** Sort ke baad barabar times ek doosre ke bagal me hote hain. List ko ek baar chalo, barabar numbers ki har line gino, aur time ko uski ginti ke saath print karo. Sort ke baad ye O(n) hai.
- **Agar times me milliseconds hon, `h:m:s.ms`?** Aadhi raat se milliseconds lo: ek aur level ke saath wahi idea, 86399999 tak, jo abhi bhi `int` me aata hai.

**Revision card:** h:m:s ko ek baar sec = h · 3600 + m · 60 + s me parse karo; Time type sec se compare hota hai; library sort; har hissa 2 digits me print karo, `%02d`; kachcha text kabhi sort mat karo.

**Text ek baar padho, numbers sort karo, aur text aakhir me wapas likho. Ghadi ko sirf value se matlab hai, aur padhne wale ko sirf format se.**
