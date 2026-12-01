## Samasya

**Ek signal second 0 par green se shuru karke `g` seconds green, `y` seconds yellow aur `r` seconds red dohraata hai. Car sirf green par paar kar sakti hai. `q` cars me se har ek ke liye, wo second `t` diya hai jab wo aati hai; print karo ki wo kitne seconds wait karti hai.**

```
Input:
5 2 3 9
0 4 5 6 7 9 10 23 1000000000000000000

Output:
0
0
5
4
3
1
0
0
0
```

Cycle 10 seconds ka hai: green 0 se 4, yellow 5 aur 6, red 7 se 9. Green par car 0 wait karti hai. Yellow ya red par car agle cycle ke shuru hone tak wait karti hai: second 5 wali car second 10 tak wait karti hai.

## Samasya samjho

Kahaani: Indore me Palasia chauraahe ka vyast signal. Constable Rekha jaanti hai ki har car signal par kab pahunchti hai aur jaanna chahti hai ki wo wahan kitni der khadi rahi. Light ek fixed pattern follow karti hai jo kabhi nahi badalta. To kisi bhi second ka rang poori tarah 3 numbers `g`, `y` aur `r` se tay hota hai.

Ye 2 jaal wala simulation hai. Pehla jaal 2 rangon ke beech ka border hai: sample me second 5 kis rang ka hai, green ya yellow? Doosra jaal size hai: car second 10^18 par aa sakti hai, aur cycle 1 second jitna chhota ya 3·10^9 seconds jitna lamba ho sakta hai.

**Statement se checklist.**

1. Second 0 par ek cycle shuru hota hai, green ke saath.
2. 1 cycle ke andar: `g` seconds green, phir `y` seconds yellow, phir `r` seconds red.
3. Phir agla cycle turant shuru hota hai, phir green ke saath. Cycle ki length `g + y + r` hai.
4. Jo car green second par aaye wo turant paar karti hai: wait 0.
5. Yellow ka matlab ruko, bilkul red ki tarah.
6. Ruki hui car apne aane ke baad pehle green second par paar karti hai. Kyunki har cycle green se shuru hota hai, ye agle cycle ki shuruaat hai.
7. Border second par naya rang pehle se laagu hai: second `g` yellow hai, aur cycle ka pehla second green hai.
8. Cars ek doosre ko nahi rokti, to har car ka jawab alag se nikalta hai.

**Border rule intervals ki tarah.** Rule 7 likhne ka sabse saaf tareeka half-open intervals hai. 1 cycle ke andar seconds ko `0, 1, ..., cycle - 1` number do. Tab:

- green `[0, g)` hai: seconds `0` se `g - 1`,
- yellow `[g, g + y)` hai,
- red `[g + y, cycle)` hai.

Half-open interval `[a, b)` me `a` hai par `b` nahi. To 3 rang bina overlap aur bina gap ke ek doosre ko chhoote hain, aur cycle ke har second ka theek 1 rang hai. Agar `y = 0`, yellow interval khaali hai, aur red seedha green ke baad aata hai. Agar `r = 0`, red interval khaali hai, aur cycle yellow par khatam hota hai.

> **Note:** Jab bhi statement time ko phases me baante, har phase ko half-open interval `[start, end)` ki tarah likho. Tab sawaal "second `t` kis phase me hai?" ka 1 jawab hai, borders samet, aur khaali phases (length 0) ko koi special case nahi chahiye.

**Limits.** `t` 10^18 tak jaata hai. Ye signed 64-bit integer me fit hota hai (limit lagbhag 9.2·10^18 hai) par 32 bits me nahi. Cycle `g + y + r` 3·10^9 tak ho sakta hai, jo bhi 32-bit `int` me fit nahi hota, bhale hi `g`, `y` aur `r` har ek fit hote hain. Sabse lamba wait `y + r` hai, zyaada se zyaada 2·10^9. Wo `int` me bas fit hota hai, par wo 64-bit values se `cycle - p` ki tarah nikalta hai, to use bhi 64-bit rakhna sabse aasaan hai.

Hal ka dhaancha:

```
read g, y, r, q -> cycle = g + y + r -> for each t: p = t mod cycle -> 0 if p < g else cycle - p
```

## Hal tak pahuncho

**State.** Lagbhag kuch nahi! Light ki ghadi ke alawa koi yaad nahi. State `g` aur `cycle` hai, jo kabhi nahi badalte, aur har car ke liye uska apna `t` aur `p`, cycle ke andar ki position. Cars ek doosre par asar nahi daalti (rule 8), to cars ke beech koi state hai hi nahi. Simulation ke liye ye anokha hai, aur ye ishaara hai ki ek formula intezaar kar raha hai.

**Example 1:** `g = 5, y = 2, r = 3`, times `0 4 5 6 7 9 10 23 10^18`.

**Kyun ye example?** Ye 1 cycle ke har border ko paar karta hai. Cycle 10 hai. Second 4 aakhri green second hai: wait 0. Second 5 pehla yellow second hai; rule 7 se light ab green nahi, to car second 10 tak wait karti hai: 5 seconds. Second 6 4 wait karta hai. Second 7 pehla red second hai aur 3 wait karta hai. Second 9 aakhri red second hai aur 1 wait karta hai. Second 10 naya cycle shuru karta hai: green, wait 0. Second 23 apne cycle me 3 seconds andar hai: green. Aakhir me 10^18: ye 10 ka multiple hai, to cycle ki shuruaat hai: green.

**Example 2:** `g = y = r = 10^9`, times `999999999`, `1000000000`, `2999999999`, `3000000000`, `10^18`.

**Kyun ye example?** Ye 64-bit arithmetic aur bahut bade scale par borders test karta hai. Cycle 3·10^9 seconds ka hai. Second 999999999 aakhri green second hai: wait 0. Second 1000000000 pehla yellow second hai: second 3·10^9 tak wait, to 2000000000 seconds. Ye number abhi bhi `int` me fit hota hai, par bas, aur cycle 3·10^9 khud nahi. Second 2999999999 aakhri red second hai: wait 1. Second 3000000000 cycle 2 shuru karta hai: green. Aur 10^18 = 333333333 · 3·10^9 + 10^9, to ye phir pehla yellow second hai: wait 2000000000.

**Example 3:** `g = 4, y = 1, r = 0`, times `3 4 5 9`.

**Kyun ye example?** Red hai hi nahi. Cycle 5 hai: green 0 se 3 aur yellow 4. Second 4 wali car ko phir bhi rukna hai (yellow ka matlab ruko), aur wo agle cycle ke liye 1 second wait karti hai. 9 wali car agle cycle me usi jagah hai, aur wo bhi 1 wait karti hai.

**Corner cases**, kisi bhi code se pehle:

- `y = 0` aur `r = 0`: light hamesha green, har wait 0.
- `y = 0`: red green ke turant baad aata hai.
- `r = 0`: yellow seedha agle green me chala jaata hai.
- `t = 0`: pehle cycle ka pehla second, green.
- `t` theek border par: half-open intervals use karo.
- Bade `y` aur `r` ke saath `g = 1`: lagbhag 2·10^9 ka wait.

### Brute force

Sabse shabdik program second 0 se light ko follow karta hai. Use 1 second ek baar me chalne ki zaroorat nahi; wo 1 poora cycle ek baar me kood sakta hai jab tak us cycle tak na pahunche jisme `t` hai:

```
start = 0
while start + cycle <= t: start += cycle      # the cycle [start, start + cycle) holds t
p = t - start
wait = 0 if p < g else cycle - p
```

Ye sahi hai. Par loop kitni baar chalta hai? Lagbhag `t / cycle` baar. 10-second cycle aur `t = 10^18` ke saath ye 1 car ke liye 10^17 chhalaang hain. 10^9 chhalaang per second par ye 3 saal se zyaada hai. Pehle sample me hi aisi car hai, to ye program use kabhi khatam nahi karta.

Chhote inputs par apna solution check karne ke liye hum ek alag saada program use karte hain: har car ke liye wo cycle ki shuruaat `(t // cycle) · cycle` nikalta hai, us cycle ke 3 rang seconds ki saaf ranges ki tarah likhta hai, aur dekhta hai ki kaun si range `t` ko rakhti hai. Ise likhna dheema hai par galat karna bahut mushkil, aur ye chhote tests par second-by-second chaal se match karta hai.

### Optimal

Upar ka loop `start` ko `cycle` ke us sabse bade multiple ki tarah nikalta hai jo `t` se zyaada nahi. Uske liye loop ki zaroorat nahi: ye theek `t - (t mod cycle)` hai. To `t` ki apne cycle ke andar ki position bas ye hai:

```
p = t mod cycle
```

Ye allowed kyun hai? Kyunki light **periodic** hai: rules 1 se 3 se, har cycle ek jaisa dikhta hai. To second `t` ka rang pehle cycle ke second `p` ka rang hai. Formally, `t = k · cycle + p` jahan `0 ≤ p < cycle`, aur `t` se pehle ke `k` poore cycles kuch nahi badalte.

Ab jawab seedha intervals se aata hai:

- Agar `p < g`, light green hai: wait 0.
- Warna car yellow ya red par hai. Agla green second agle cycle ki shuruaat hai, jo `cycle - p` seconds door hai.

To poora solution ye hai:

```
cycle = g + y + r
for each t:
    p = t mod cycle
    print 0 if p < g else cycle - p
```

Har car 1 division leti hai. Ye is chapter ka "jab simulation bahut lamba ho, cycle dhoondho" wala idea hai, apne sabse saral roop me: cycle hume statement khud deta hai.

`cycle - p` sahi kyun hai, aur, maan lo, "red ke ant tak" kyun nahi? Kyunki red ka ant **hi** agle cycle ki shuruaat hai. Agar `r = 0`, yellow cycle ke ant par khatam hota hai, aur formula phir bhi sahi wait deta hai. Hume kabhi poochhna nahi padta "yellow ya red?", kyunki dono ka matlab hai "agle cycle ka wait karo".

**Ise likhne ka ek aur tareeka.** Kuch log wo pal nikalna pasand karte hain jab car paar karti hai: agle cycle ki shuruaat `next = (t / cycle + 1) · cycle` hai, aur wait `next - t` hai. Red ya yellow par ye `cycle - p` jaisa hi number deta hai. Yahan `next` zyaada se zyaada 10^18 + 3·10^9 hai, jo abhi bhi signed 64-bit integer me fit hota hai. Par remainder wala roop aadat ke taur par zyaada safe hai: wo kabhi guna nahi karta, to overflow nahi ho sakta, tab bhi jab times 64-bit limit ke aur paas hon.

**Galat mod 1: cycles chalna.** Brute force wala loop safe lagta hai, kyunki wo khud light jaisa dikhta hai. **Lekin ye galat jawab deta hai!** Ye koi jawab hi nahi deta: 10^18 ke paas `t` aur kuch seconds ke cycle ke saath ye saalon chalta hai, aur judge Time Limit Exceeded batata hai. Hamare sample 1 me hi 10-second cycle ke saath `t = 10^18` hai.

**Galat mod 2: green ke liye `p <= g`.** Likhna aasaan hai "green `g` seconds chalta hai, to 0 se `g` tak `p` green hai". Ye `g + 1` seconds ginta hai. Second `g` par light pehle se yellow hai (rule 7). Sample 1 me second 5 wali car ko 5 ki jagah 0 milta. Interval `[0, g)` kaagaz par likho aur comparison `p < g` apne aap aata hai.

**Galat mod 3: yellow ka matlab chalo.** Kai drivers yellow ko "jaldi karo" samajhte hain. Statement kehta hai yellow ka matlab ruko. Jo program "paar kar sakta hai" ke liye `p < g + y` use karta hai wo sample 1 ki seconds 5 aur 6 wali cars ke liye 5 aur 4 ki jagah 0 print karta hai. Checklist ka rule 5 ise rokne ke liye hai.

**Galat mod 4: cycle `int` me.** `g`, `y` aur `r` har ek zyaada se zyaada 10^9 hain, to `int` me fit hote hain, aur `int cycle = g + y + r;` likhna swaabhaavik hai. Par 3·10^9 fit nahi hota. Java me jod ghoom kar -1294967296 ban jaata hai, aur har jawab galat hai; sample 2 me ek wait -2294967296 aata hai. C++ me signed overflow undefined behaviour hai, jo aur bhi bura hai. `g`, `y`, `r` aur `cycle` ko shuru se `long long` / `long` declare karo.

> **Note:** "Har value `int` me fit hoti hai" ka matlab "unka jod fit hota hai" nahi. 10^9 tak ki 2 values ka jod zyaada se zyaada 2·10^9 hai, jo abhi bhi fit hota hai (limit 2147483647 hai). Aisi 3 values 3·10^9 tak pahunch sakti hain, jo nahi hota. Type chunne se pehle gino ki tum kitni terms jod rahe ho.

**C++.** `g`, `y`, `r`, `cycle`, `t` aur `p` ke liye `long long` use karo. `t % cycle` safe hai kyunki `t ≥ 0`, to remainder kabhi negative nahi. `ios::sync_with_stdio(false)` ke baad `cin` se padho; ek chhota lambda `isGreen(p)` border rule ko 1 jagah rakhta hai. Saare jawab 1 `string` me banao.

**Java.** Har jagah `long` use karo, aur times `Long.parseLong` ya byte reader se padho. Ek `static boolean isGreen(long p)` helper half-open interval ko document karta hai. `g`, `y`, `r` ko `Integer.parseInt` se padh kar phir mat jodo: yahi theek galat mod 4 hai.

**JavaScript.** `Number` sirf 2^53 tak sateek hai, lagbhag 9·10^15. 10^18 tak ke times apne aakhri digits kho dete hain, to `t % cycle` galat hai. Hamara reference har value ke liye `BigInt` use karta hai.

## Code likho

Type karne se pehle check karo:

- Kya `cycle`, `t` aur `p` saare 64-bit hain?
- Kya green test `p < g` hai, sakhti se kam?
- Kya yellow rukna ginta hai?
- Kya cycles ya seconds par koi loop nahi hai?

[[code-tabs]]

Saare 5 versions har car ke liye wahi 3 steps karte hain: `p = t mod cycle` nikalo, use `g` se compare karo, aur ya to 0 ya `cycle - p` print karo. C++ aur Java versions rang ka test ek chhote helper me rakhte hain. Output 1 buffer me banta hai aur ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 3 par dekhte hain: `g = 4, y = 1, r = 0`, cars seconds 3, 4, 5 aur 9 par.

[[visual:signal-dry-run]]

Cycle 5 seconds ka hai. Second 3 wali car ka `p = 3` hai, jo `g = 4` se kam hai: green, wait 0. Second 4 wali car ka `p = 4` hai: green nahi, to wo `5 - 4 = 1` second wait karti hai. Second 5 wali car `p = 0` ke saath agla cycle shuru karti hai: green. Second 9 wali car ka `p = 4` phir se hai: wait 1. Output `0 1 0 1` hai.

Corner cases haath se:

- `g = 1, y = 0, r = 0`: cycle 1 hai, har `p` 0 hai, har wait 0.
- `g = 3, y = 0, r = 2` aur `t = 3`: `p = 3`, green nahi, wait `5 - 3 = 2`. Red green ke turant baad aaya.
- `g = 1, y = r = 10^9` aur `t = 1`: `p = 1`, wait `2000000001 - 1 = 2000000000`.

Phir range checker ke khilaaf stress test, aur range checker ka chhote times par second-by-second chaal ke khilaaf:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 4 tak `g`, 0 se 3 tak `y` aur `r`, aur 40 tak times use karte hain, to borders aur khaali phases hamesha aate rehte hain. Hamara solution saare 300 par match hua. `p <= g` version inme se 168 par alag tha, aur "yellow ka matlab chalo" version 176 par. `int` cycle version saare chhote tests par match karta hai; sirf 2^31 se upar `g + y + r` wale tests use pakadte hain.

> **Note:** Apne tests me border values jaan boojh kar daalo: har phase ke liye pehla second, aakhri second, aur 1 second baad. Jab cycle lamba ho, random times lagbhag kabhi theek border par nahi padte, to generator ko unpar nishaana lagaana hoga.

**Time complexity:** O(`q`): har car ke liye 1 remainder aur 1 comparison.

**Space complexity:** output ke liye O(`q`).

Dilchasp baatein:

- **Periodic matlab modulo.** Jab pattern period `c` ke saath dohraaye, second `t` theek second `t mod c` jaisa bartaav karta hai. Wo ek line 10^17 steps tak ke loop ki jagah leti hai.
- **Half-open intervals border ke jhagde khatam karte hain.** `[0, g)`, `[g, g + y)`, `[g + y, cycle)` har second ko theek 1 rang dete hain, tab bhi jab kisi phase ki length 0 ho.
- **Yellow aur red mil jaate hain.** Dono ek hi pal par khatam hote hain, agle cycle ki shuruaat par, to program ko unme fark karne ki kabhi zaroorat nahi.

Humne kaise test kiya:

- Range checker aur second-by-second chaal ne chhote cases check kiye.
- Theek `g`, `g + y` aur cycle ki shuruaat par times `p <= g` pakadte hain.
- Yellow seconds par times "yellow ka matlab chalo" pakadte hain.
- 2^31 se upar cycles `int` cycle pakadte hain.
- Chhote cycles ke saath 10^18 ke paas times cycle-by-cycle chaal pakadte hain.

Aam galtiyan:

- Second 0 se `t` tak chalna.
- Green ke liye `p <= g` likhna.
- Yellow ko paar karne dena.
- `g + y + r` ko 32 bits me jodna.
- 10^18 tak ke times ke liye JavaScript `Number` use karna.

Is chapter ke related problems: `clock-hand-angles` (ek aur dohraata cycle, jahan time 12 ghante modulo chhota hota hai) aur `date-after-days` (door ki tareekh, 146097 dinon ke poore 400-saal ke cycles kood kar).

Interview follow-ups:

- **Agar car ko paar karne ke liye 2 green seconds chahiye to?** Tab aane wali car ke liye green asal me 1 second pehle khatam hota hai: wo sirf tab shuru kar sakti hai jab `p < g - 1`, aur agar `g = 1` to koi car kabhi paar nahi kar sakti, to statement ko ise mana karna hoga. Naya interval likho aur wahi modulo rakho.
- **Agar cars queue banayein aur har green second me sirf 1 car paar kare to?** Tab cars ek doosre par asar daalti hain; unhe aane se sort karo aur queue simulate karo, par cycles ke upar phir bhi modulo arithmetic se koodo, chal kar nahi.
- **Agar signal ka offset ho, green second 0 ki jagah second `s` par shuru ho to?** `p = (t - s) mod cycle` use karo, dhyaan rakhte hue ki `t < s` ke liye result negative na ho (remainder lene se pehle `cycle` jodo).
- **Agar ek line me 2 signals hon to?** Pehle par wait nikalo, doosre tak ka safar time jodo, aur doosre signal ke numbers ke saath formula phir lagao.

**Revision card:** 64 bits me `cycle = g + y + r`; `p = t mod cycle`; green `[0, g)` hai; agar `p < g` to wait 0, warna `cycle - p`. Jaal: cycle by cycle chalna (TLE), `p <= g`, yellow ko chalo maanna, cycle `int` me.

**Jab duniya dohraaye, time ko cycle se modulo karo, har phase ko half-open interval ki tarah likho, aur agle cycle ki shuruaat ko har wait ka ant banne do.**
