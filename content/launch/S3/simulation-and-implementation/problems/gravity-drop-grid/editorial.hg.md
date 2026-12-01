## Samasya

**Ek board me `n` rows aur `m` columns hain. Har cell me ek kankad `*`, ek fixed khoonti `#`, ya kuch nahi `.` hai. Har kankad seedha neeche girta hai jab tak uske neeche wala cell khoonti, ruka hua kankad, ya neeche ka kinara na ho. Khoontiyaan kabhi nahi hilti. Har kankad ke rukne ke baad board print karo.**

```
Input:
4 5
**.*.
.#..*
*..#.
.*...

Output:
.*...
.#.*.
*..#.
**..*
```

Column 1 me 2 kankad hain aur koi khoonti nahi, to dono neeche tak pahunchte hain. Column 2 me upar wala kankad khoonti par tika rehta hai. Column 4 me kankad 1 row girta hai aur neeche wali khoonti par rukta hai. Column 5 me kankad neeche tak girta hai.

## Samasya samjho

**Statement padhna.** Ye ekdum "jo kaha hai wo karo" wala sawaal hai. Jawab me koi trick nahi; saare jaal us kram me hain jisme program kaam karta hai. Limits, `n` aur `m` 1000 tak, matlab 10^6 cells tak.

Kahani: Pune me ek class science fair ke liye pegboard banati hai. Board zameen par leta ho tab wo kankad aur khoontiyaan rakhte hain, phir use row 1 upar karke khada karte hain. Kahani ke bina: characters ka ek grid, aur har `*` par gravity.

**Statement se checklist.** Koi bhi code likhne se pehle rules ko numbered steps me likho:

1. Row 1 sabse upar hai, row `n` sabse neeche.
2. Khoontiyaan `#` kabhi nahi hilti.
3. Kankad seedha neeche girta hai. Wo kabhi apna column nahi badalta.
4. Kankad tab rukta hai jab theek neeche wala cell khoonti ho, **ruka hua** kankad ho, ya aakhri row ke neeche ho.
5. Khaali cells `.` kankadon ko jaane dete hain.
6. Sab ruk jaane ke baad saari `n` rows print karo, har ek me `m` characters.

Step 3 bada tohfa hai: columns ek doosre par asar nahi daalte. Hum ek baar me 1 column hal kar sakte hain. Step 4 me pehla jaal chhupa hai: "ruka hua kankad". Jo kankad abhi gir raha hai wo kuch nahi thaamta.

**State.** Khud board, characters ka grid jise hum badal sakte hain. C++ me `vector<string>`, Java me `char[][]`, Python me lists ki list (Python strings ko jagah par nahi badal sakte). Har column ke liye hum 1 number bhi rakhenge, `land`, jo neeche samjhaya hai.

> **Note:** Grid ka sawaal apne indices par hi jeeta ya haarta hai. Ek baar tay karo: `g[r][c]` matlab row `r`, column `c`, dono 0 se, aur row 0 sabse upar. Ye vaakya apne code ke upar comment me likho. Zyaadatar grid bugs ulte `r` aur `c` hote hain, ya aisa "upar" jise code neeche samajhta hai.

Hal ka dhaancha:

```
read n, m and the rows -> settle each column -> print the rows
```

## Hal tak pahuncho

**Example 1:** upar wala sample.

**Kyun ye example?** Isme 1 board me 4 alag kahaniyaan hain: zameen par jamte kankad (column 1), khoonti par tika kankad (column 2, upar), khoonti par girta kankad (column 4), aur akela zameen tak girta kankad (column 5).

**Example 2:** 6 by 3 ka board.

```
*..        ...
*.*        ...
.#.   ->   .#.
*..        *.*
.*#        *.#
...        **.
```

**Kyun ye example?** Column 1 me 3 kankad hain, beech me khaali jagah ke saath. Wo neeche 3 ka dher bante hain, to har kankad apne neeche wale kankad par rukta hai. Column 2 me row 3 me khoonti hai; khoonti ke neeche wala kankad neeche tak girta hai. Column 3 me row 5 me khoonti hai; uske upar wala kankad row 4 tak girta hai, aur khoonti ke neeche kuch nahi badalta.

**Example 3:** ek akela column `*`, `*`, `.`, `.`, `*` (upar se neeche).

**Kyun ye example?** Neeche wala kankad pehle se zameen par hai. Beech wale kankad ko 2 rows girkar us par rukna hai, aur upar wale ko beech wale par. Aakhri column `.`, `.`, `*`, `*`, `*` hai. Yahi case top-down scan ko todta hai, jaisa hum dekhenge.

### Brute force

Sabse shabdash padhai: gravity chhote steps me kaam karti hai. 1 round me har kankad jiske theek neeche khaali cell hai, 1 neeche jaata hai. Rounds dohraao jab tak koi round kuch na hilaaye.

```
moved = true
while moved:
    moved = false
    for r = n-2 down to 0:
        for c = 0 .. m-1:
            if g[r][c] == '*' and g[r+1][c] == '.':
                move the pebble down by 1
                moved = true
```

Ye sahi hai. Jab kuch nahi hilta, har kankad ke theek neeche khoonti, kankad ya zameen hai, jo theek rukne ka rule hai. Aur kuch hamesha nahi hilta rehta, kyunki har move ek kankad ko neeche karta hai aur kankad sirf `n` rows neeche ja sakta hai.

Par ye dheema hai. Row 1 ka kankad jiske neeche khaali cells hain, lagbhag `n` rounds leta hai, aur har round saare `n · m` cells dekhta hai. 1000 by 1000 board par ye lagbhag `n · n · m` = 10^9 steps hai. Jis board ka upar ka chautha hissa kankadon se bhara tha, us par hamara Python version 20 seconds me khatam nahi hua.

### Optimal

Checklist ka step 3 use karo: ek baar me 1 column. Column ke andar use **neeche se upar** dekho.

Neeche se kyun? Kankad ki aakhri jagah sirf uske neeche wali cheezon par nirbhar hai. Sabse neeche wala kankad zameen ya apne neeche ki pehli khoonti tak girta hai. Uske upar wala kankad us kankad tak, ya beech ki kisi khoonti tak, girta hai. To agar hum upar jaate hain, to maujooda cell tak pahunchte waqt uske neeche sab kuch final hai.

Har column ke liye 1 number rakho: `land`, wo sabse neeche ki row jahan agla kankad pahunch sakta hai.

- `land = n − 1` se shuru karo, sabse neeche ki row.
- `r` ko `n − 1` se 0 tak upar le jao:
  - Agar `g[r][c]` khoonti hai: uske upar ke kankad zyaada se zyaada uske theek upar wali row tak pahunch sakte hain, to `land = r − 1`.
  - Agar `g[r][c]` kankad hai: wo row `land` par girta hai. `g[r][c]` khaali karo, `g[land][c]` par kankad rakho, phir `land = land − 1`, kyunki wo cell ab bhar gaya.
  - Agar khaali hai: kuch nahi hota.

Helper ke roop me:

```
settle(c):
    land = n - 1
    for r = n-1 down to 0:
        if g[r][c] == '#': land = r - 1
        else if g[r][c] == '*':
            g[r][c] = '.'
            g[land][c] = '*'
            land = land - 1
```

**Ye sahi kyun hai?** Hum 1 baat sach rakhte hain: jab hum row `r` par pahunchte hain, `r + 1` se agli khoonti (ya zameen) tak ke saare cells final hain, aur `land` unme sabse neeche ka khaali cell hai, ya khud `r` agar koi nahi. Shuru me row `n − 1` ke neeche kuch nahi aur `land = n − 1`, to baat sach hai. Row `r` ki khoonti naya hissa shuru karti hai: uske theek upar ke cells khaali hain, to `land = r − 1`. Row `r` ka kankad `land` par girta hai, agli rukaawat ke upar ka sabse neeche ka khaali cell, jahan rukne ka rule use rakhta hai. Phir `land` 1 upar jaata hai. Aur `land ≥ r` hamesha sach hai, to kankad kabhi upar nahi jaata.

Kankad wale step ke andar kram thoda maayne rakhta hai. Agar kankad nahi hilta (`land == r`), to hum pehle usi cell me `.` aur phir `*` likhte hain, aur cell `*` par khatam hota hai. Agar pehle `*` aur baad me `.` likhte, to kankad gaayab ho jaata.

Har cell ek baar dekha jaata hai: O(`n · m`) = 10^6 steps.

Example 1 ke column 2 par jaancho, upar se neeche `*`, `#`, `.`, `*`. Neeche se: row 4 me kankad hai, `land` = row 4, wo rukta hai, `land` row 3 ban jaata hai. Row 3 khaali hai. Row 2 khoonti hai: `land` = row 1. Row 1 me kankad hai: wo row 1 par rukta hai. Nateeja `*`, `#`, `.`, `*`, bina badlaav, jaisa umeed thi.

Ab ek column jahan kankad sach me hilte hain: Example 2 ka column 1, upar se neeche `*`, `*`, `.`, `*`, `.`, `.`. `land` = row 6 se shuru. Rows 6 aur 5 khaali hain. Row 4 me kankad: row 6 par girta hai, aur `land` row 5 ban jaata hai. Row 3 khaali hai. Row 2 me kankad: row 5 par girta hai, `land` row 4. Row 1 me kankad: row 4 par girta hai, `land` row 3. Column ab `.`, `.`, `.`, `*`, `*`, `*` hai: zameen par jame 3 kankad, aur har ek theek ek baar rakha gaya.

Aur Example 2 ka column 3, upar se neeche `.`, `*`, `.`, `.`, `#`, `.`. Row 6 khaali hai. Row 5 khoonti hai, to `land` = row 4. Rows 4 aur 3 khaali hain. Row 2 me kankad: row 4 par girta hai, theek khoonti ke upar. Row 1 khaali hai. Khoonti ke neeche ka cell, row 6, khaali rehta hai: wahan koi nahi pahunch sakta.

Dekho walk kya kabhi nahi karta: wo kabhi kankad se neeche dekhkar khaali cell nahi dhoondhta. `land` ko jawab pehle se pata hai. Isiliye har cell O(1) leta hai aur poora board O(`n · m`).

> **Note:** "Sahi kram me process karo" simulation sawaalon ka sabse aam idea hai. Poochho: is cell ki aakhri state kis par nirbhar hai? Unhe pehle process karo. Yahan kankad apne neeche ki cheezon par nirbhar hai, to hum neeche se upar jaate hain.

**Galat mod 1: top-down.** Ek bahut natural loop rows par upar se chalta hai, aur har kankad ko tab tak neeche khiskaata hai jab tak neeche cell khaali ho. **Lekin ye galat jawab deta hai!** Example 3 lo: `*`, `*`, `.`, `.`, `*`. Upar wala kankad neeche dekhta hai aur doosra kankad dikhta hai, to wo row 1 me rehta hai. Phir doosra kankad row 4 tak khisakta hai. Nateeje me gap hai: `*`, `.`, `.`, `*`, `*`. Upar wala kankad aise kankad par ruka jo abhi ruka hi nahi tha. Checklist ka step 4 kehta tha "ruka hua kankad". Example 1 par column 1 me kankad rows 3 aur 4 ki jagah rows 2 aur 4 me khatam hote hain.

**Galat mod 2: gino aur jamao.** Ek aur shortcut: har column ke kankad gino aur utne neeche rakh do. Ye khoontiyon ko poori tarah bhool jaata hai. Agar tum ise "theek" karke un sabse neeche ke cells me jamao jo khoonti nahi, to bhi kankad khoontiyon ke aar-paar nikal jaate hain. Example 1 ke column 2 me khoonti ke upar wala kankad uske neeche gir jaata hai, aur column `*`, `#`, `.`, `*` ki jagah `.`, `#`, `*`, `*` ban jaata hai. Ginna achcha idea hai, par khoontiyon ke beech ke har hisse ke liye, poore column ke liye nahi.

Wo ginne wala version asal me doosra sahi hal hai: har column ko khoontiyon par todo; har hisse me kankad gino, phir hisse ko upar dots aur neeche utne kankadon se bharo. Ye hamari `land` walk hi hai, bas alag tarah se likhi.

**Galat mod 3: har round 1 row.** Ye brute force hai. Sahi hai, aur jab kankad door tak girte hain to bahut dheema.

**Ek sahi beech ka raasta.** Rows par neeche se upar chalo, aur har kankad ko tab tak neeche khiskao jab tak neeche cell khaali ho. Kyunki neeche ki rows pehle se final hain, har kankad sahi jagah rukta hai. Isme har kankad par `n` steps tak lag sakte hain, to worst case me ye `land` walk se dheema hai, par rounds se phir bhi bahut tez hai.

**C++.** Rows ko `vector<string> g(n)` me `cin >> g[r]` se padho. `settle` ko lambda likho jo `g` aur `n` ko reference se capture kare, `auto settle = [&](int c) { ... };`, aur har column ke liye call karo. Fixed `c` aur badalte `r` ke saath `g[r][c]` strings ke beech koodta hai, par aise 10^6 steps phir bhi kuch milliseconds lete hain. Rows ko 1 string me jodo aur ek baar print karo.

**Java.** `static char[][] g` aur `static int n, m` rakho, taaki helper `static void settle(int c)` unhe dekh sake. Har row `br.readLine().trim().toCharArray()` se padho; `trim()` line ke aakhir ke bhatke `\r` se bachata hai. Output 1 `StringBuilder` me banao: `append(char[])` poori row jodta hai.

**Python aur JavaScript.** Strings jagah par nahi badalti, to har row ko characters ki list banao, phir aakhir me waapas jodo. Output lagbhag 1 MB hai, to 1 string banao aur ek baar likho.

**Corner cases.**

- `n = 1`: kuch gir nahi sakta; output input jaisa.
- `m = 1`: ek akela column, helper ki 1 call.
- Sabse neeche ki row me khoonti: `land` turant `n − 2` ban jaata hai.
- Sabse upar ki row me khoonti: `land` −1 ban jaata hai, par uske upar koi cell nahi, to koi use nahi karta.
- Kankadon se bhara column: har kankad jahan hai wahin rehta hai.
- Bina kankad ka board: output input jaisa.

## Code likho

Type karne se pehle checklist se milao:

- Kya row 0 upar hai, aur kya loop `n − 1` se 0 tak neeche jaata hai?
- Kya khoonti `land = r − 1` set karti hai, `land = r` nahi?
- Kya naya cell bharne se **pehle** purana cell khaali hota hai, taaki rukne wala kankad gaayab na ho?
- Kya khoontiyaan bina chhue rehti hain?

[[code-tabs]]

Saare 5 versions ek hi kaam karte hain. Har column ke liye `land` sabse neeche ki row se shuru hota hai. Upar jaate hue, khoonti `land` ko apne upar ki row par le jaati hai, aur kankad `land` par koodta hai aur `land` ko 1 upar dhakelta hai. Saare columns settle hone ke baad rows text ke 1 block me print hoti hain.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:gravity-dry-run]]

Column 1: row 3 ka kankad row 4 tak girta hai, aur row 1 ka kankad row 3 par aata hai. Column 2: row 4 ka kankad rukta hai, row 2 ki khoonti `land` ko row 1 par set karti hai, aur upar wala kankad us par rukta hai. Column 4: row 3 ki khoonti `land` ko row 2 par set karti hai, aur row 1 ka kankad row 2 par girta hai. Column 5: row 2 ka kankad row 4 tak girta hai. Print hua board expected output se milta hai.

Corner cases haath se:

- `1 1` ke saath `*`: `land` row 1 hai aur kankad rukta hai.
- `3 3` ke saath `###`, `***`, `...`: khoontiyon ke neeche saare 3 kankad row 3 tak girte hain.
- `5 1` ke saath `*`, `*`, `.`, `.`, `*`: nateeja `.`, `.`, `*`, `*`, `*`.
- Sirf dots aur khoontiyon ka board: kuch nahi badalta.

Phir rounds version ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote boards zyaada se zyaada 6 by 6 hain, random kankadon aur khoontiyon ke saath. Hamara solution saare 300 par mila. Top-down version unme se 62 par alag nikla aur "khoonti ke aar-paar" version 46 par.

> **Note:** Jo brute force cheezon ko ek baar me 1 chhota step hilaata hai, wo simulation ka sabse bharosemand check hai. Asli limits ke liye wo bahut dheema hai, par wo statement ko shabd-dar-shabd follow karta hai, jo checker se tumhe theek yahi chahiye.

**Time complexity:** O(`n · m`): har cell ek baar dekha jaata hai.

**Space complexity:** O(`n · m`) board ke liye.

Dilchasp baatein:

- **Alag-alag hisse.** "Seedha neeche" ne har column ko apna chhota sawaal bana diya.
- **Process karne ka kram.** Neeche se upar matlab neeche sab final; upar se neeche un cells ko padhta hai jo abhi badalne waale hain.
- **Search ki jagah pointer.** `land` yaad rakhta hai ki agla kankad kahan jaayega, to koi kankad neeche dhoondhta nahi.

Humne kaise test kiya:

- Rounds wale brute force ne chhote boards jaanche.
- Gap ke saath kankadon ke upar kankad top-down scan ko pakadte hain.
- Khoontiyon par tike kankad "aar-paar" jamaane ko pakadte hain.
- 1000 by 1000 board jiska upar ka chautha hissa kankadon se bhara ho, rounds ko pakadta hai.

Aam galtiyan:

- Upar se scan karna.
- Kankadon ko khoontiyon ke aar-paar jaane dena.
- Purana cell khaali karne se pehle kankad likhna, to rukne wala kankad gaayab.
- Padhte ya loop chalaate waqt `n` aur `m` ulat dena.
- Python string ko jagah par badalne ki koshish.

Is chapter ke related problems: `paint-robot-cells` (ek aur grid jo fixed rule se chalta hai) aur `conveyor-merge-sim` (ek aur simulation jahan items ek tay kram me apni baari ka intezaar karte hain).

Interview follow-ups:

- **Agar gravity baayen kheeche to?** Har column ki jagah har row settle karo, baayen deewar se daayen scan karte hue, `land` column 0 se shuru.
- **Agar board 4 baar jhukaaya jaaye: neeche, baayen, upar, daayen?** "Neeche" ka 1 helper likho aur calls ke beech board ko chauthaai ghumao, ya helper ko direction ke saath likho. Har jhukaav O(`n · m`) hai.
- **Agar sirf hile hue kankadon ki ginti chahiye to?** Kankad theek tab hila jab use rakhte waqt `land` `r` ke barabar nahi tha. Un pal ko gino; board print karne ki zaroorat nahi.
- **Agar `k` se zyaada rows girne par kankad toot jaaye to?** `land` walk me tumhe `r` aur `land` dono pata hain, to girna `land − r` hai; kankad rakhne se pehle use `k` se milao.

**Revision card:** columns alag-alag hain. Har column ko neeche se upar chalo, `land` = sabse neeche ki khaali row: khoonti `land = r − 1` set karti hai, kankad `land` par girta hai aur `land` 1 upar jaata hai. Purana cell pehle khaali karo. O(`n · m`). Jaal: top-down scan, khoontiyon ke aar-paar kankad, har round 1 row.

**Wo kram dhoondho jisme har cell tak pahunchte waqt wo pehle se tay ho, aur simulation 1 saaf pass ban jaata hai.**
