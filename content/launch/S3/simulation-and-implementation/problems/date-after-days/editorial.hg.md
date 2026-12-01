## Samasya

**Har sawaal me ek date `D M Y` aur dinon ki ginti `d` hai: `d` din baad aane wali date aur uska weekday print karo, leap years Gregorian rule se. 1 January 1900 ko Monday tha, aur `d` 10^9 jitna bada ho sakta hai.**

```
Input:
2
28 2 2100 1
28 2 2000 1

Output:
1 3 2100 Monday
29 2 2000 Tuesday
```

Saal 2100 leap year nahi hai, to 28 February 2100 ke baad ka din 1 March hai. Saal 2000 leap year hai, to 28 February 2000 ke baad ka din 29 February hai.

## Samasya samjho

Ye calendar problem hai, aur calendar kuch rules wali ek chhoti machine hai. Yahan zyaadatar galat jawab 1 bhoole hue rule se aate hain, aur baaki tab jab `d` bahut bada ho aur calendar har baar 1 din palta jaaye. Isliye pehle hum rules ko checklist me likhte hain.

Apne shabdon me: Udupi ka Sri Krishna temple trust apne tyohaar bahut pehle se plan karta hai. Ek date `D M Y` ke liye wo poochhte hain: "is date ke `d` din baad kaunsi date hai, aur kaunsa weekday?" Kabhi `d` 0 hota hai (wahi din), aur kabhi 10^9, jo lagbhag 2.7 million saal hai. Unhe jawab usi shakal me chahiye: din, mahina, saal, phir weekday ka naam.

**Statement se checklist.**

1. Mahinon me January se December tak 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30 aur 31 din hote hain.
2. Leap year me February me 29 din hote hain.
3. Saal leap year hai agar wo 4 se divisible hai, **siwaay** un saalon ke jo 100 se divisible hain, jo tabhi leap year hain jab 400 se bhi divisible hon. To 2024 aur 2000 leap years hain; 1900 aur 2100 nahi.
4. 1 January 1900 ko Monday tha. Weekdays har 7 din me dohraate hain.
5. "`d` din baad" ka matlab: calendar ko 1 din aage palto, `d` baar. `d = 0` par date nahi badalti.
6. `D M Y` aur weekday ka naam pehle capital letter ke saath print karo, spaces se alag, bina leading zeros ke.

Rule 3 ke 3 hisse hain, aur zyaadatar programs rule 3 par hi toot-te hain. Dheere bolo: 4 se divisible, par 100 se nahi, jab tak 400 se na ho.

Ab limits.

- `q` 10^4 sawaal tak hai.
- Shuru ka saal 1900 se 9999 tak hai, aur shuru ki date asli date hai.
- `d` 0 se 10^9 tak hai. Jawab ka saal lagbhag 2.75 million tak ja sakta hai. Wo phir bhi seedha number print hota hai.
- Saari values 32-bit `int` me aati hain: sabse badi lagbhag `10^9 + 3·10^6` hai, 2147483647 se neeche. Phir bhi hum 64-bit integers use karte hain, kyunki yahan unki koi keemat nahi aur sawaal hi khatam ho jaata hai.

> **Note:** Calendar ko har baar 1 din palatna rule 5 ka seedha matlab hai. Ye sahi hai, aur 1 sawaal ke liye lagbhag 10^9 steps hai. Limits batati hain ki hume bada kadam chahiye.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain. Har ek 1 rule check karta hai.

**Example 1:** `28 2 2100`, `d = 1` → `1 3 2100 Monday`.

**Kyun ye example?** 2100 4 se aur 100 se divisible hai, par 400 se nahi. To ye leap year nahi hai aur February 28 ko khatam hota hai. Sirf "4 se divisible" wala program `29 2 2100` print karta hai, ek din jo hai hi nahi.

**Example 2:** `28 2 2000`, `d = 1` → `29 2 2000 Tuesday`.

**Kyun ye example?** 2000 400 se divisible hai, to aakhir me ye leap year hai. Jo program "100 se divisible, to leap year nahi" par ruk jaata hai wo `1 3 2000` print karta hai. Examples 1 aur 2 milkar rule 3 ke saare 3 hisse check karte hain.

**Example 3:** `1 1 1900`, `d = 10^9` → `4 1 2739807 Sunday`.

**Kyun ye example?** Ye sabse bada `d` hai. Weekday aasaan hai: 10^9 = 7 · 142857142 + 6, to Monday ke 6 weekdays baad, yaani Sunday. Mushkil hissa date hai. Har baar 1 din karke ye 1 sawaal ke liye 10^9 steps hai, aur 10^4 sawaal ho sakte hain.

Chalo Example 1 ka weekday bhi haath se nikaalte hain, kyunki uske liye hume ek tareeka chahiye. 1 January 1900 se 1 January 2100 tak 200 saal hain. 1900 se 2099 ke leap years: 4 ke multiples 1900, 1904, ..., 2096 hain, yaani 50. 1900 leap year nahi hai, aur 2000 hai. To 49 leap years hain aur `200 · 365 + 49 = 73049` din. Phir January 2100 ke 31 din aur February ke 28 tak 27 aur, to 28 February 2100, 1 January 1900 ke baad din `73049 + 31 + 27 = 73107` hai. `d = 1` jodo: `73108`, aur `73108 mod 7 = 0`. Monday ke 0 din baad Monday hai. Match ho gaya.

**State.** Aage badhte hue hum kya rakhte hain?

- `y`: current saal.
- `rest`: kitne din aur chalne hain **saal `y` ki 1 January ke baad**.

Trick doosre item me hai. Saal ke beech se chalna gadbad hai. Isliye pehle hum shuru ke saal ki 1 January par waapas jaate hain, aur wo din `d` me jod dete hain. Jaise, 20 November 2099, 1 January 2099 ke baad din 323 hai (January se October tak 304 din, plus 19). To "20 November 2099 plus 500 din" wahi hai jo "1 January 2099 plus 823 din". Ab har kadam ek poora saal ya poora mahina hai uski shuruaat se, aur hume kabhi "aadhe saal" wala case nahi chahiye.

### Brute force

Rule 5 ko seedha karo. `D`, `M`, `Y` rakho aur 1 din jodo, `d` baar. Jab `D` mahine `M` ki length paar kare, agle mahine ke din 1 par jao; jab `M` 12 paar kare, agle saal ki January par jao. Weekday ke liye 1 January 1900 se shuru ki date tak din gino aur `d` jodo.

```
repeat d times:
    D = D + 1
    if D > month_len(M, Y): D = 1, M = M + 1
    if M > 12: M = 1, Y = Y + 1
```

Ye saaf taur par sahi hai, aur chhote `d` par tez program check karne ka sabse achha tool hai. Par Example 3 ke liye ye 10^9 steps hai. Is loop ke hamare C++ version ne us 1 sawaal par lagbhag 1.1 seconds liye. 10^4 sawaalon ke saath ye ghante lega.

### Optimal

Cycle dhoondho. Gregorian calendar har 400 saal me dohraata hai, aur hum theek gin sakte hain ki wo kitna lamba hai.

- 400 saal me 4 ke multiples 100 saal hain.
- Unme se 100 ke multiples 4 saal hain, aur wo leap years nahi hain.
- Un 4 me se 400 ka multiple 1 saal hai, aur wo phir se leap year hai.

To 400 saal me `100 - 4 + 1 = 97` leap years hain, aur `400 · 365 + 97 = 146097` din. Yahi key number hai. Kisi bhi date me 146097 din jodne se wahi din aur mahina milta hai, 400 saal baad. Ek bonus bhi hai: `146097 = 7 · 20871`, to weekday bhi dohraata hai.

1 sawaal ka plan:

1. Saal `Y` ki 1 January par jao: `off` = 1 January se `D M Y` tak ke din. `rest = off + d` rakho.
2. Poore cycles kudo: `Y = Y + 400 · (rest / 146097)` aur `rest = rest mod 146097`. Ab `rest < 146097`.
3. Poore saal chalo: jab tak `rest ≥` saal `Y` ki length, use ghatao aur `Y + 1` par jao. Ye zyaada se zyaada 400 steps hai.
4. Poore mahine chalo: jab tak `rest ≥` saal `Y` me mahine `M` ki length, use ghatao aur agle mahine par jao. Ye zyaada se zyaada 11 steps hai.
5. Din `rest + 1` hai.
6. Weekday `(1 January 1900 se shuru ki date tak ke din + d) mod 7` hai, jahan 0 ka matlab Monday.

Step 6 ke liye saal `Y` se pehle ke din hum formula se ginte hain, loop se nahi. Saal 1 se saal `p` tak leap years ki ginti `p/4 - p/100 + p/400` hai (integer division): rule 3 ke 3 hisse, gine hue. To 1900 se `Y - 1` tak ke leap years `p = Y - 1` ki ginti minus `p = 1899` ki ginti hain. Saal `Y` se pehle ke din `365 · (Y - 1900)` plus wo hain.

Chhote helpers har line ko rule jaisa padhne layak banate hain:

```
is_leap(y)    = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
month_len(m, y) = 29 if m == 2 and is_leap(y) else MONTH[m]
year_len(y)   = 366 if is_leap(y) else 365
```

Chalo plan ko `20 11 2099` aur `d = 500` par chalaate hain. Step 1: `off = 323`, to `rest = 823`. Step 2: 823 146097 se kam hai, to koi jump nahi. Step 3: 2099 me 365 din, `rest = 458`, saal 2100. 2100 me bhi 365 din (leap year nahi!), `rest = 93`, saal 2101. 93 365 se kam hai, to ruk jaate hain. Step 4: January me 31 din, `rest = 62`; February 2101 me 28, `rest = 34`; March me 31, `rest = 3`; April me 30 aur 3 kam hai, to April me rukte hain. Step 5: din `3 + 1 = 4`. Jawab 4 April 2101 hai.

Jump sahi kyun hai? Date "saal `y` ki 1 January, plus `rest` din" lo. Agar `rest ≥ 146097`, to un dinon ke pehle 146097 bilkul 400 poore saal hain, `y` se `y + 399` tak, `y` kuch bhi ho, kyunki lagaataar kisi bhi 400 saal me theek 97 leap years hote hain. To "1 January `y` plus `rest`" wahi date hai jo "1 January `y + 400` plus `rest - 146097`". Ise `rest / 146097` baar ek saath karna step 2 hai.

**Galat mod 1: sirf "4 se divisible".** Ye wahi rule hai jo hum me se kai logon ne school me seekha. **Lekin ye galat jawab deta hai!** Example 1 par ye `29 2 2100` print karta hai. Ye weekday bhi todta hai: 1900 se ginte hue ye 1900 ke liye hi ek leap day jod deta hai, to 28 February 1900 ke baad har weekday 1 din late hai, aur Example 2 `Tuesday` ki jagah `29 2 2000 Wednesday` print karta hai. Lambe walk me ye har 400 saal me 3 extra din bhi ginta hai, to bada `d` asli date se kai din door girta hai.

**Galat mod 2: calendar har baar 1 din palatna.** Sahi, aur bahut slow, jaisa humne naapa. "har baar 1 saal" bhi bahut slow hai: 10^9 din har sawaal ke liye lagbhag 2.7 million saal hai.

**Galat mod 3: "leap year?" ek hi baar, shuru ke saal ke liye, tay karna.** Ye state bug hai. Program walk se pehle `leap = is_leap(Y)` nikaalta hai aur phir wahi 1 value har saal aur har February ke liye use karta hai. Example 3 par 1900 leap year nahi hai, to walk har saal ko 365 din maanta hai, aur `4 1 2739807` ki jagah `19 3 2739807` print karta hai. State "hum kis saal me hain" walk ke dauraan badalti hai, to jo bhi us par tika hai use har saal ke liye dobara nikaalna padega.

**Galat mod 4: cycles kudna par 1 January par waapas jaana bhoolna.** Agar tum 20 November se kudo aur phir saal "20 November se 20 November" chalo, to tumhe poochhna padega ki us hisse me is saal ki 29 February hai ya agle saal ki. Off-by-one bugs bilkul wahin rehte hain. Pehle 1 January par jaana ye sawaal hi hata deta hai.

> **Note:** Lambe simulation se nikalne ka classic tareeka cycle hai. 1 poore cycle ki length nikaalo, check karo ki uske baad state wahi hai, aur jitne poore cycles fit hon unhe kud jao. Phir sirf bacha hua simulate karo.

**C++.** `y`, `d` aur `rest` ke liye `long long`, halaanki `int` bhi fit hota. Chhote functions `bool isLeap(long long y)` aur `int monthLen(int m, long long y)`, ek array `MONTH[13]` jiska index 0 use nahi hota, aur 7 weekday names ka ek array. Saare jawab 1 `string` me banao aur ek baar print karo.

**Java.** Wahi, `static boolean isLeap(long y)` aur `static int monthLen(int m, long y)` ke saath. Lines `BufferedReader` aur `StringTokenizer` se padho, aur `StringBuilder` se ek baar print karo.

**Python aur JavaScript.** Integer division Python me `//` aur JavaScript me `Math.floor(x / y)` hai; saari values 2^53 se bahut neeche rehti hain, to JavaScript numbers exact hain.

## Code likho

Type karne se pehle plan ko checklist se milao:

- Kya `is_leap` me rule 3 ke saare 3 hisse hain?
- Kya mahine ki length **current** saal `y` ke liye nikalti hai, shuru ke saal ke liye nahi?
- Kya weekday **shuru** ki date plus `d` se nikalta hai, 0 matlab Monday ke saath?
- Kya `d = 0` wahi date waapas deta hai? (`rest = off`, koi jump nahi, koi saal step nahi, aur mahine ka walk `D` par lautta hai.)
- Kya output `D M Y Weekday` hai, bina leading zeros ke?

[[code-tabs]]

Saare 3 versions plan ke 6 steps ek hi order me follow karte hain. C++ aur Java versions helpers `isLeap`, `monthLen` aur `yearLen` upar rakhte hain, to `main` ka loop chhota hai. Python version me bhi wahi helpers hain. Har ek me 2 `while` loops saal ka walk aur mahine ka walk hain, aur har ek zyaada se zyaada kuch sau baar chalta hai.

## Jaancho aur seekho

Chalo code ko 1 sawaal par dekhte hain: 20 November 2099 plus 500 din.

[[visual:calendar-dry-run]]

Code pehle 1 January 2099 par jaata hai, to `rest` 823 hai. Kudne ke liye koi poora cycle nahi. Saal ka walk 2099 aur 2100 hataata hai, dono 365 din, aur 2101 me `rest` 93 par rukta hai. Mahine ka walk January, February aur March hataata hai aur April me `rest` 3 par rukta hai. Jawab 4 April 2101 hai.

**Corner cases**, har ek ke saath code kya karta hai:

- `d = 0`: wahi date aur uska apna weekday.
- Us saal ki 28 February jo 100 se divisible hai par 400 se nahi (1900, 2100): agla din 1 March hai.
- 400 se divisible saal ki 28 February (2000, 2400): agla din 29 February hai.
- 29 February plus 365 din: agle saal ki 28 February, kyunki agle saal 29 February nahi hai.
- 31 December plus 1 din: agle saal ki 1 January.
- `d` theek 146097: wahi din aur mahina, 400 saal baad, aur wahi weekday.
- 31 December 9999 se sabse bada `d`: saal 2.7 million paar jaata hai aur poora print hota hai.

Phir har baar 1 din wale brute force ke against stress test, chhote `d` aur century years ke paas ki dates par:

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

`small` mode century year se 2 saal pehle se 1 saal baad tak ki dates aur 3000 tak `d` chunta hai, to walk aksar 1900, 2000, 2100 ya 2400 paar karta hai. Hamara reference saare 300 par match hua. "4 se divisible" wala version pehle hi seed par fail hua. Bade `d` ke liye brute force bahut slow hai, to humne reference ko 10^9 ke paas `d` wale kuch sawaalon par har baar 1 din wale loop ke C++ version se bhi check kiya: same jawab.

> **Note:** Calendar ka achha stress test dates wahan rakhta hai jahan rules badalte hain: February ka end, December ka end, aur century years. Random dates unhe kam hi chhooti hain; generator ko unpar nishana lagana padta hai.

**Time complexity:** worst case me O(q · 400): har sawaal me `off` ke liye zyaada se zyaada 11 mahine, 1 jump, zyaada se zyaada 400 saal aur zyaada se zyaada 11 mahine. 10^4 sawaalon ke liye ye lagbhag 4·10^6 simple steps hai.

**Space complexity:** output ke liye O(q), uske alawa O(1).

Dilchasp baatein:

- **146097 7 ka multiple hai.** To date aur weekday ek hi 400 saal ke cycle se dohraate hain. Ye Gregorian calendar ka ek khushkismat sanyog hai.
- **Weekday ko walk ki zaroorat hi nahi.** Wo sirf kul dinon par tika hai, to wo 1 formula hai: shuru ki date se pehle ke din, plus `d`, mod 7.
- **Pehle 1 January par jaana state ko simple banata hai.** State bas `(y, rest)` hai, aur har kadam ek poora saal ya poora mahina hataata hai.

Humne kaise test kiya:

- Samples 2100, 2000 aur sabse bada `d` check karte hain.
- Century aur leap years ki 28 February aur 29 February par nishane wale tests galat leap rule pakadte hain.
- 10^9 ke paas `d` wale tests har baar 1 din wale program ko rokte hain.
- Kai leap years paar karne wale bahut sawaal sirf shuru ke saal ke liye nikaale leap flag ko pakadte hain.
- `d = 0`, 31 December aur 1 January wale tests walk ke kinaare check karte hain.

Aam galtiyan:

- 100 aur 400 wale hisson ke bina leap rule.
- Har saal ke liye shuru ke saal ki February use karna.
- Weekday galat anchor se ginna, ya 0 ko Monday ki jagah Sunday maanna.
- `d` bahut bada hone par calendar har baar 1 din palatna.

Is chapter ke related problems: `clock-hand-angles` (12 ghante ka cycle, doosri shakal me) aur `state-cycle-shortcut` (lambe simulation ke poore cycles kudna).

Interview follow-ups:

- **Agar `d` negative ho sakta ho (pehle ke din) to?** Pehle ki tarah 1 January par jao; agar `rest` negative hai, to poore cycles peeche kudo jab tak wo negative na rahe, aur phir hamesha ki tarah aage chalo. Python ke `//` aur `%` ye pehle se karte hain; C++ aur Java me sign haath se theek karna padta hai.
- **Agar `d` 10^18 tak ho to?** Jump phir bhi kaam karta hai; sirf types badalte hain. `rest / 146097` aur saal ko tab 64-bit integers chahiye, aur saal lagbhag 2.7·10^15 tak ja sakta hai.
- **Agar hume 2 dates ke beech din chahiye to?** Har date ko usi formula se "1 January 1900 se din" me badlo, aur ghatao.

**Revision card:** leap year agar 4 se divisible aur 100 se nahi, ya 400 se divisible. 1 January par jao, 400 saal ke `rest / 146097` cycles kudo, zyaada se zyaada 400 saal aur 11 mahine chalo, din `rest + 1` hai. Weekday `(1 January 1900 se din + d) mod 7` hai.

**Jab simulation ek fixed ginti ke steps ke baad dohraata hai, cycle ek baar naapo, use kud jao, aur sirf bacha hua hissa simulate karo.**
