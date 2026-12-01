## Samasya

**`t` students me se har ek ke liye tumhe `n` marks aur ek pass mark `p` milta hai. Pehle us mark ki position print karo, 1 se gin kar, jo `p` se kam hai, ya 0 agar koi mark `p` se kam nahi.**

```
Input:
3
4 33
45 67 89 12
3 40
50 60 70
1 35
20

Output:
4
0
1
```

Pehla student 45, 67 aur 89 me pass hai, aur subject 4 me 12 se fail hai. Doosre student ka koi mark 40 se kam nahi. Teesre student ka 1 subject hai, aur 20, 35 se kam hai.

## Samasya samjho

Apne shabdon me: Verma ma'am re-exam notices bana rahi hain. Har student ke liye wo marks order me dekhti hain aur pehle us subject par rukti hain jahan mark us student ke pass mark se kam hai. Notice me wahi subject likha jaata hai. Jis student ka aisa koi subject nahi, use notice nahi milta, aur uske liye hum 0 print karte hain.

Jo phrases maayne rakhte hain:

- **"`p` se kam".** Kam matlab strictly kam: `mark < p`. Theek `p` wala mark pass hai. To `p = 33` ke liye mark 33 pass hai aur 32 fail.
- **"pehla mark".** Hume sabse pehli position chahiye. Baad ke fail marks jawab nahi badalte.
- **"1 se gin kar".** Pehla subject position 1 hai, to jawab 1 se `n` tak hai, ya 0 jab koi fail mark nahi. 0 kabhi asli position nahi ho sakta, isiliye "koi nahi" ke liye wo safe hai.
- **"`t` students", har ek ki "`n p` wali line" aur "`n` marks wali line".** Input numbers ki 1 lambi stream hai. Student 2 ke marks student 1 ke aakhri mark ke theek baad aate hain. Input me kuch nahi batata ki 1 student kahan khatam hota hai, siwaay har student ki shuruaat ke number `n` ke.
- **Limits.** `t` 10^4 tak hai, `n` 2 · 10^5 tak, aur saare students par `n` ka sum zyaada se zyaada 2 · 10^5 hai. Marks 0 se 100 tak hain.

**Statement me clue.** "Pehla mark jo `p` se kam hai" ek aisa scan maangta hai jo pehli hit par ruk sake. 1 input me "`t` students" batata hai ki input ek stream hai, jo student ke baad student padhi jaati hai. In 2 baaton ko jodo to is problem ka asli sawaal milta hai: jab kisi student ka jawab 2 marks ke baad hi pata chal jaaye, to us student ke baaki marks ka kya karein? Algorithm 800 rating ka aur aasaan hai. Trap padhne me hai.

> **Note:** Multi-test input me 1 test ko agle se alag karne wali ek hi cheez hai: uski shuruaat ki ginti. Agar tum us ginti se kam numbers padhoge, to baad ka har test galat jagah se padha jaayega.

## Hal tak pahuncho

**Pehla sawaal:** student ke marks ko dekhna kab rok sakte hain, aur unhe padhna kab rok sakte hain?

Ye 2 alag cheezein hain. Dekhna hamare jawab ke baare me hai: pehla fail mark dikhte hi jawab tay ho jaata hai. Padhna input stream ke baare me hai: student ke baaki marks abhi bhi usme hain, aur agle student ke shuru hone se pehle unhe nikaalna zaroori hai.

Chalo ise chhote cases se check karte hain.

**Example 1:** `n = 4`, `p = 33`, marks `45 67 89 12`.

**Kyun ye example?** Ye sample 1 ka pehla student hai. Marks 45, 67 aur 89 sab kam se kam 33 hain. Mark 12, 33 se kam hai, position 4 par. Jawab 4 hai. Dhyaan do ki fail mark student ka aakhri mark hai. Agar koi program is mark par padhna rok de, to kuch peeche nahi chhootta, aur galti chhupi rehti hai.

**Example 2:** `n = 3`, `p = 40`, marks `50 60 70`.

**Kyun ye example?** Koi mark 40 se kam nahi, to jawab 0 hai. Yahan har program saare 3 marks padhta hai, kyunki use rukne ki koi wajah nahi milti.

**Example 3:** `n = 3`, `p = 50`, marks `10 99 98`, uske baad 2nd student `2 60` marks `70 80` ke saath.

**Kyun ye example?** 1st student turant fail hota hai: 10, 50 se kam hai, to jawab 1 hai. Ab us program ko dekho jo pehle fail mark par padhna rok deta hai. Usne `3 50 10` padha hai. Stream ke agle numbers `99 98 2 60 70 80` hain. Program ab 2nd student shuru karta hai: wo `n = 99` aur `p = 98` padhta hai. Phir marks padhta hai: 2, 98 se kam hai, to wo 1 print karta hai aur phir ruk jaata hai. Agar 3rd student hota, to bache hue `60 70 80` wo student ban jaate, `n = 60` ke saath. Asli 2nd student ka jawab 0 hai, par program ne 1 print kiya, aur uske baad sab kuch bhi kachra hai.

**Example 4:** `n = 2`, `p = 33`, marks `33 32`.

**Kyun ye example?** Ye "kam" ko test karta hai. Mark 33, 33 se kam nahi, to subject 1 pass hai. 32, 33 se kam hai, to jawab 2 hai. `<=` use karne wala program 1 print karta hai.

**Example 5:** 2 students, har ek `n = 1` ke saath: `1 50` / `20` aur `1 50` / `80`.

**Kyun ye example?** Har student ka sirf 1 mark hai. Pehle fail mark par padhna rokne wale program ke paas bhi chhodne ko kuch nahi bachta, kyunki fail mark hi aakhri mark hai. To jin tests me har `n` 1 hai wo bug kabhi nahi pakad sakte. Bug pakadne wale test ko aisa fail mark chahiye jiske baad usi student ke aur marks hon.

Ye raha Example 3 ka stream, jaise 2 programs use dekhte hain. Har column input ka 1 number hai, order me:

| input ka number | 2 | 3 | 50 | 10 | 99 | 98 | 2 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|---|---|---|---|
| sahi program ise padhta hai | `t` | `n` | `p` | mark 1 | mark 2 | mark 3 | `n` | `p` | mark 1 | mark 2 |
| early-`break` program ise padhta hai | `t` | `n` | `p` | mark 1 | `n` | `p` | mark 1 | (bina padha) | (bina padha) | (bina padha) |

2 rows pehle 4 numbers tak sahmat hain. `break` ke baad student 1 ke 2 marks galat program ke saamne abhi bhi hain, aur wo unhe student 2 ka `n` aur `p` maan leta hai. Uske baad har number ka matlab galat hai.

**Lalchaane wala galat raasta.** Neeche ka code natural lagta hai, aur efficient bhi lagta hai: jin marks ki zaroorat nahi unhe kyun padhein?

```
for each student:
    read n, p
    first = 0
    for i in 1..n:
        read x
        if x < p:
            first = i
            break          # stops READING the student's marks
    print first
```

Ise dono samples par chalao. Sample 1 me 1st student aakhri mark par fail hota hai, 2nd student kabhi fail nahi hota, aur 3rd ka 1 mark hai. Sample 2 me bhi yahi hai: har fail mark apne student ka aakhri mark hai. To `break` kabhi koi mark peeche nahi chhodta, aur output sahi hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `1` aur `0` ki jagah `1` aur `1` print karta hai, aur zyaada students ke saath ye bache hue numbers se jo bhi bane wahi print karta rahega. Hidden tests me aise students hain jinka pehla fail mark lambi list me jaldi aata hai, aur aise pehle student ke baad har jawab galat jagah se padha jaata hai.

### Brute force

Statement ko code me kehne ka sabse safe tareeka: student ke saare marks padho, `p` se kam mark wali har position jodo, aur sabse chhoti print karo, ya 0 agar koi nahi.

```
for each student:
    read n, p, then read all n marks
    failed = [i for i in 1..n if mark[i] < p]
    print min(failed) if failed is not empty, else 0
```

Ye kabhi jaldi nahi rukta, na padhne me na dekhne me, to ye trap me nahi gir sakta. Ye kaafi tez bhi hai: har student par `O(n)`. Ise hum stress test me checker ki tarah use karte hain, kyunki ye jawab solution se alag tareeke se nikaalta hai.

### Optimal

Saaf rule: **pehle poora test padho, phir compute karo.** Python me input ke saare tokens ek saath padho, student ke `n` marks 1 slice ki tarah lo, aur position `pos` ko scan se **pehle** un sabke aage le jaao. C++ aur Java me pehle `n` marks array me padho. Phir array scan karo aur `p` se kam pehle mark par ruko. Wo `break` safe hai, kyunki wo sirf dekhna rokta hai, padhna nahi.

```
for each student:
    read n, p
    read all n marks into marks[]        # the input is now at the next student
    first = 0
    for i in 1..n:
        if marks[i] < p:
            first = i
            break                        # safe: only stops looking
    print first
```

Ye sahi kyun hai? Har student ke liye program theek `n + 2` numbers padhta hai: `n`, `p` aur `n` marks. To jab agla student shuru hota hai, stream theek us student ke `n` par khadi hai. Induction se, har student sahi jagah se padha jaata hai. 1 student ke andar scan position 1 se upar jaata hai aur pehle `i` par rukta hai jahan `marks[i] < p`, jo definition se pehla fail subject hai. Agar koi `i` nahi chalta, `first` 0 rehta hai.

Ek 2nd sahi style bhi hai jo marks store nahi karta: loop me har mark padho, kabhi `break` mat karo, aur sirf pehli fail position yaad rakho, jaise `if (first == 0 && x < p) first = i;` se. Ye bhi saare `n` marks padhta hai. Dono styles theek hain. Store-then-scan style rule ko saaf dikhata hai, isiliye hamara code use use karta hai.

**`return` ke saath wahi trap.** Bahut log 1 test ka kaam ek function me rakhte hain, jo achhi aadat hai. Par jo function apna input khud padhta hai aur jawab pata chalte hi return kar deta hai, usme theek wahi bug hai:

```
int solve() {
    int n, p; cin >> n >> p;
    for (int i = 1; i <= n; i++) {
        int x; cin >> x;
        if (x < p) return i;     // the other marks are never read
    }
    return 0;
}
```

Fix pehle jaisa hi hai: function ko pehle saare `n` marks vector me padhne do, aur uske baad hi jawab dhoondho, ya jawab pata chalne ke baad bhi padhte raho. `return` tabhi safe hai jab test ka aakhri number padh liya gaya ho.

Kharcha har student par `O(n)` aur kul `O(n ka sum)` hai, zyaada se zyaada 2 · 10^5 numbers.

> **Note:** Multi-test problem me input padhne wale loop ke andar `break` lagbhag hamesha bug hai. Pehle padho, phir stored values ke alag loop me `break` karo, ya padhte raho aur flag use karo.

**C++ details.** `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke baad `cin` se padho. `for (auto &x : marks) cin >> x;` se bhara `vector<int> marks(n)` theek `n` numbers padhta hai. Dhyaan do ki early `break` wala C++ program crash nahi hota: `cin` khushi se agle student ke numbers ko marks ki tarah padh leta hai. Yahi is bug ko khatarnaak banata hai: koi error nahi, sirf galat jawab.

**Java details.** Tez reader use karo, marks `int[]` me padho, phir scan karo. `first` ko students wale loop ke **andar** declare karo. Agar wo bahar rehta hai aur sirf fail mark milne par set hota hai, to sab me pass student pichhle student ka jawab print karta hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya hum har student ke theek `n` marks padhte hain, tab bhi jab jawab jaldi pata chal jaaye?
- Kya test `mark < p` hai, taaki `p` ke barabar mark pass ho?
- Kya hum 1 se gini positions print karte hain, aur fail mark na ho to 0?
- Kya `first` har student ke liye 0 se shuru hota hai?

[[code-tabs]]

Saare 5 versions pehle student ke `n` marks padhte hain, phir unhe scan karte hain. Python aur JavaScript versions scan se pehle position ko marks ke aage le jaate hain. C++ aur Java versions marks ko array me padhte hain. Har version me `break` scan ke andar hai, padhne ke andar kabhi nahi.

## Jaancho aur seekho

Chalo sample 1 par code ko chalte hue dekhte hain.

[[visual:early-exit-dry-run]]

1st student ke liye position saare 4 marks ke aage jaati hai, phir scan position 4 par 12 paata hai. 2nd student ke liye position 3 marks ke aage jaati hai aur scan ko kuch nahi milta: 0. 3rd student ke liye position 1 mark ke aage jaati hai, aur 20, 35 se kam hai: 1.

Pehle 2 samples chalao. Phir galat ideas todne ke liye bane cases chalao:

- Example 3, `3 50` / `10 99 98` aur `2 60` / `70 80`: expected `1` aur `0`. Padhte hue early `break` `1` aur `1` print karta hai.
- `2 33` / `33 32`: expected 2. `<=` wala version 1 print karta hai.
- Fail student ke baad pass student: 2nd jawab 0 hona chahiye. Jo version pichhle student ka `first` rakhta hai wo purani position print karta hai.
- 2 · 10^5 marks wala 1 student jiska 1st mark fail hai: expected 1, aur program ko khatam hone se pehle baaki saare marks phir bhi padhne chahiye.

**Khud breaking test kaise banayein.** Tumhe 1 input me 2 cheezein chahiye: ek student jiske pehle fail mark ke baad aur marks hon, aur uske baad kam se kam 1 aur student. Aisa sabse chhota input 2 students ka hai: 1st ke marks `10 99`, taaki fail mark pehle aaye, aur koi bhi 2nd student. Jaldi rukne wala koi bhi multi-test solution submit karne se pehle ye test likho; isme 30 seconds lagte hain.

Phir stress test: brute force ko solution ke against bahut saare chhote random inputs par chalao, jahan `p` 30 se 36 tak aur marks 28 se 40 tak hain, taaki fail marks, `p` ke barabar marks aur jaldi jawab sab aam hon.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Solution ki jagah early-`break` wala C++ program rakhne par loop round 1 me ruk gaya: 100 random students me koi na koi student hamesha apne aakhri mark se pehle fail hota hai.

Time ke liye: 2 · 10^5 marks Python me lagbhag 0.03 seconds aur C++ me lagbhag 0.01 seconds lete hain.

**Time complexity:** har student par O(n), kul O(`n` ka sum).

**Space complexity:** 1 student ke marks ke liye O(n); flag style me O(1).

Dilchasp baatein:

- **Yahan jaldi rukne se kuch nahi bachta.** Marks waise bhi padhne hain, to padhne me early `break` program ko tez bhi nahi banata. Sirf galat banata hai.
- **Samples apni shakal se ye bug chhupa lete hain.** Jab har fail mark apne student ka aakhri hota hai, to padhna sanyog se sahi jagah rukta hai.
- **Padhna aur jawab dena 2 alag kaam hain.** Inhe 2 alag loops me rakhne se code 1 line lamba hota hai aur bugs ki poori kism hat jaati hai.
- **Jawab 0 "koi nahi" ke liye safe hai** sirf isliye ki positions 1 se shuru hoti hain. 0-based positions ke saath tumhe -1 chahiye hota.

Aam galtiyan:

- Jahan statement "kam" kehta hai wahan `<=` use karna.
- Position ki jagah 0-based index print karna.
- Pichhle student ka `first` rakhe rehna.
- **Is problem ka trap: test padhte hue jaldi return karna.** Multi-test problem me test ka jawab aksar uska input khatam hone se pehle pata chal jaata hai: pehla fail mark, list me ek 0, ek pair jo pehle hi chal gaya. Agar tumhara code padhne wale loop se `break` karta hai, ya padhne wale function se `return` karta hai, to us test ka baaki hissa input me reh jaata hai, aur agla test use apna `n` samajh kar padhta hai. Program crash nahi hota; bas baad ke har test ke galat jawab print karta hai. Yahan samples phir bhi pass hote hain, kyunki unke fail marks sab end me hain. Multi-test problem ke har submit se pehle har `break` aur `return` dhoondho aur check karo ki koi bhi current test ka padhna na chhode. Safe aadat: pehle poora test memory me padho, phir compute karo.

Related problems: is chapter me `savings-target-day` (aisa scan jo pehle chalne wale din par rukta hai, safe kyunki poora test pehle padha jaata hai) aur statements padhne wale chapter me `many-tests-light-reset` (1 input me bahut saare tests, jahan har test saaf shuru hona chahiye).

Interview follow-ups:

- **Agar input bahut bada ho aur hum poora test store na kar sakein?** Tab marks 1 by 1 padho aur `break` mat karo: flag rakho, pehli fail position yaad rakho, aur `n` marks padhne tak padhte raho. Memory `O(1)` hai.
- **Agar sawaal sirf ye ho ki "kya student ka koi mark 0 hai", YES ya NO?** Ye doosre roop me wahi trap hai. Jawab YES pehle 0 par pata chal jaata hai, par us 0 ke baad ke marks agle student se pehle phir bhi padhne hain.
- **Agar fail subjects ki ginti bhi print karni ho?** Loop ko waise bhi har mark dekhna hai, to usi pass me `mark < p` gino, aur pehli position pehle jaisi rakho.
- **Agar input har student ke marks ke end me -1 de, shuruaat me `n` ki jagah?** Tab har student ke liye us -1 tak padhna hoga, aur wahi trap aata hai: -1 se pehle rukna marks peeche chhod deta hai.

**Jab jawab jaldi pata chale, dekhna roko, padhna nahi: har multi-test program ko agla test shuru hone se pehle test ke saare numbers nikaalne chahiye.**
