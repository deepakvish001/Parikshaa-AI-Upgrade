## Samasya

**Ek sheet ki rows ki lambai alag alag hai. Sheet ko aise ghumao ki column `j` row `j` ban jaaye: nayi row `j` me har us row ka item `j` ho jisme wo hai, upar se neeche.**

```
Input:
4
3 12 15 11
1 20
5 9 14 10 13 17
2 16 18

Output:
12 20 9 16
15 14 18
11 10
13
17
```

Har team me runner 1 hai, isliye pehli line me saare 4 time hain: 12, 20, 9 aur 16. Team 2 me sirf 1 runner hai, isliye wo line 2 se bahar ho jaati hai. Line 3 me team 1 aur 3 ka runner 3 hai. Sirf team 3 me runner 4 aur 5 hain, isliye aakhri 2 lines me 1 time hai. Sabse lambi row me 5 time hain, isliye 5 lines hain.

## Samasya samjho

Turant code par mat koodo. Table ko karvat dilana 2 line ka loop lagta hai. Pech shabd "jagged" me hai: saari rows ki lambai ek jaisi nahi.

Statement ko tod kar dekho:

- **Input rows ki ek list hai.** Row `i` team `i` hai. Uski apni lambai `L` hai.
- **Output bhi rows ki list hai.** Nayi row `j` hai "har us team ka runner `j` jiske paas wo hai".
- **Nayi row ke andar order team ka order hai.** Pehle team 1, phir team 2, aur aise hi. Jo team chhoti hai wo chhod di jaati hai, khaali jagah nahi dikhti.
- **Nayi rows ki ginti sabse lambi lambai hai.** Ye `r`, teams ki ginti, nahi hai. Ye row 1 ki lambai bhi nahi hai.

Jis sheet ki rows ki lambai alag ho use **jagged** sheet (ya jagged array) kehte hain. Poore rectangle ko karvat dilane ko **transpose** kehte hain. Yahan hum ek jagged sheet ka transpose karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read the rows -> put item j of every row into new row j, in row order -> print the new rows
```

> **Note:** Interview me pehle aakaar poochho: "Kya saari rows ki lambai same hai? Kya sheet square hai?" Bina poochhe rectangle ya square maan liya, to bug tum likh chuke ho.

### Input ke sawaal

- Kitni teams? **1 se 10^5 tak.**
- Ek row kitni lambi? **1 se 10^5 tak.** Koi row khaali nahi.
- Kul kitne time? **Zyada se zyada 10^5.** Yahi asli seema hai. Sheet me 10^5 rows lambai 1 ki ho sakti hain, ya 1 row lambai 10^5 ki, ya beech me kuch bhi, par 10^5 cells se zyada kabhi nahi.
- Ek time kitna bada? **1 se 10^6 tak.** Ye `int` me aata hai, aur hum time kabhi jodte nahi, to overflow ka dar nahi.

### Output ke sawaal

- Kitni lines? **`c`, sabse bada `L`.** 4 teams aur sabse lambi row 5 ho to 5 lines hain.
- Kya koi line khaali ho sakti hai? **Nahi.** Line `j` tabhi hai jab kisi row me item `j` ho. Line 1 me hamesha saari `r` teams hoti hain.
- Output kitna? **Utne hi numbers jitne input me time hain.** Har cell ek baar aata hai. Hum output ek string me banakar ek baar print karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti sheets haath se ghumate hain.

**Example 1:** rows `12 15 11`, `20`, `9 14 10 13 17`, `16 18` → `12 20 9 16`, `15 14 18`, `11 10`, `13`, `17`.

**Kyun ye example?** Isme 4 teams hain par 5 output lines. Sabse lambi row beech me hai. Ek chhoti row (team 2) jaldi bahar ho jaati hai, aur baaki rows chalti rehti hain. Jagged hone ki har baat yahan hai.

**Example 2:** rows `7 8 9`, `4`, `5 6` → `7 4 5`, `8 6`, `9`.

**Kyun ye example?** Row 1 sabse lambi hai. Jo program lines ki ginti row 1 se leta hai wo yahan 3 lines maanta hai, jo kismat se sahi hai. Par line 2 ke liye wo team 2 se uska runner 2 maangta hai, aur team 2 me sirf 1 runner hai. Wo read row ke end se aage chala jaata hai.

**Example 3:** rows `1000000`, `1 2 3` → `1000000 1`, `2`, `3`.

**Kyun ye example?** Row 1 sabse chhoti hai. Uski lambai 1 hai, par jawab me 3 lines hain. 2 teams hain, to jo program sheet ko square, 2 by 2, maanta hai wo 2 lines print karta hai aur time 3 kho deta hai.

Har baar haath se humne kya kiya? Humne har time liya aur 2 sawaal pooche: **ye kis nayi row me jaata hai, aur us row me kahan?**

- Kisi bhi row ki position `j` ka time nayi row `j` me jaata hai. Ye hissa aasaan hai.
- Nayi row `j` ke andar time team ke order me hain. To team 3 ka time un team 1 aur 2 ke time ke baad aata hai jo nayi row `j` me hain.

Observations:

- Agar purani rows **upar se neeche** padhein, to nayi row `j` ke time team ke order me aate hain. To hume kabhi beech me insert nahi karna padta. Hum hamesha nayi row `j` ke **aakhir me jodte** hain.
- Nayi row `j` tab chahiye jab pehli baar kisi row me item `j` ho. Kyunki row ke items hum order `1, 2, 3, …` me dekhte hain, nayi row `j` nayi row `j − 1` ke turant baad banti hai. Nayi rows ki list bhi sirf aakhir me badhti hai.
- Har cell theek ek baar rakha jaata hai. To asli kaam cells ki ginti hai, zyada se zyada 10^5.

### Brute force

Seedha tareeka hai pehle sheet ko poora rectangle banana. Sabse lambi lambai `c` dhoondho. Har row ko khaali jagahon se lambai `c` tak bharo. Ab column `j` padhna aasaan hai: rows me neeche jao aur khaali jagah chhod do.

```
c = the longest row length
pad every row with blanks up to length c
for j from 1 to c:
    for i from 1 to r:
        if row i has a real item at position j:
            print it
```

Ye saaf taur par sahi hai. Ye columns ko bilkul waise padhta hai jaise statement batata hai.

Par kaam gino. Loop `r · c` baar chalta hai, "cells ki ginti" baar nahi. Agar sheet rectangle ke kareeb hai, to ye lagbhag barabar hain. Ab ek sheet lo jisme 50001 rows hain: sab lambai 1 ki, sivaay beech ki 1 row ke jiski lambai 49999 hai. Ye sirf 50000 + 49999 = 99999 cells hain. Par `c = 49999`, to loop 50001 · 49999, yani lagbhag 2.5 · 10^9 baar chalta hai. Ye 2.5 · 10^9 khaanon ka bhara hua rectangle bhi banata hai, jo memory ke liye bahut zyada hai. Zyada tar checks khaali jagah dekhte hain.

> **Note:** Jab samasya **kul** size ki seema deti hai, jaise "saare `L` ka sum zyada se zyada 10^5", tab kaam usi kul se gino. `rows × sabse lambi row` wala loop bahut bada ho sakta hai, chahe kul chhota ho.

Brute force phir bhi chhote tests par kaam ka hai, jahan is par bharosa karke tez hal jaanch sakte hain.

### Optimal

Observations plan de chuke hain. Nayi sheet ko rows ki list me rakho, naam `cols`. Purani rows upar se neeche padho. Current row ke item `j` ke liye:

1. Agar nayi row `j` abhi nahi hai (yani `j` ab tak ki nayi rows ki ginti ke barabar hai), to `cols` ke aakhir me ek khaali nayi row jodo.
2. Item ko nayi row `j` ke aakhir me jodo.

Phir `cols` print karo, har line me 1 nayi row.

Ab container. Hume lists ki list chahiye jisme **har andar wali list ki apni lambai ho**, aur bahar wali list aur andar wali lists dono **aakhir me badhein**.

- **C++: `vector<vector<int>>`.** Bahar wala `vector` har nayi row ke liye 1 andar wala `vector<int>` rakhta hai. Har andar wala vector memory ka apna block hai, isliye har ek ka size alag ho sakta hai. `cols.emplace_back()` ek khaali nayi row jodta hai. `cols[j].push_back(x)` nayi row `j` ke aakhir me `x` jodta hai. Dono amortised O(1) hain.
- **Java: `ArrayList<ArrayList<Integer>>`.** Wahi idea. `cols.add(new ArrayList<>())` khaali nayi row jodta hai, aur `cols.get(j).add(x)` aakhir me jodta hai, amortised O(1). Andar wali lists boxed `Integer` values rakhti hain, kyunki Java collections saada `int` nahi rakh sakti. 10^5 cells ke liye ye theek hai.
- **C++ me saada 2D array `int a[R][C]` galat auzaar hai.** Ye `R · C` khaane rakh leta hai, wahi rectangle jo brute force banata hai. 50001 rows aur 49999 columns par ye lagbhag 2.5 · 10^9 khaane hain, jo koi memory limit nahi deti.

Java ki ek aur baat jaanne layak hai. Java me `int[][]` pehle se jagged hai: ye references ka array hai, aur har reference apne `int[]` ki taraf ishaara karta hai jiski apni lambai hai. `new int[r][]` bahar wala array banata hai, aur `rows[i] = new int[length]` row `i` ko apni lambai deta hai. C++ me built-in 2D array hamesha rectangle hota hai; jagged ke liye C++ ka tareeka `vector<vector<int>>` hai.

Chalo plan ko Example 1 par chalate hain. Nayi rows aise badhti hain:

- Row 1, `12 15 11`: nayi rows 1, 2 aur 3 banti hain. Unme `12`, `15`, `11` hain.
- Row 2, `20`: nayi row 1 ban jaati hai `12 20`.
- Row 3, `9 14 10 13 17`: nayi row 1 ban jaati hai `12 20 9`, nayi row 2 `15 14`, aur nayi row 3 `11 10`. Nayi rows 4 aur 5 abhi nahi hain, isliye wo banti hain, aur unme `13` aur `17` hain.
- Row 4, `16 18`: nayi row 1 hai `12 20 9 16`, nayi row 2 hai `15 14 18`.

Ye bilkul expected output hai. Dhyan do ki row 3 pehli baar nayi rows 4 aur 5 tak pahunchi, aur wo usi pal bani.

**Order sahi hai, iska saboot.** Nayi row `j` ke koi bhi 2 time lo, teams `a` aur `b` se, jahan `a < b`. Team `a` ki row hum team `b` ki row se pehle padhte hain. To team `a` ka time nayi row `j` me pehle judta hai, aur kyunki hum sirf aakhir me jodte hain, wo aage hi rehta hai. To har nayi row team ke order me hai. Aur har row ka har item `j` nayi row `j` me theek ek baar rakha jaata hai, to kuch khota nahi aur kuch dohraata nahi.

Ab lalchaane wala galat mod. Bahut log ghumana aise likhte hain, kyunki rectangle ka transpose aise hi hota hai:

```java
for (int j = 0; j < rows[0].length; j++) {   // "every row is as long as row 1"
    for (int i = 0; i < r; i++) {
        out.append(rows[i][j]).append(' ');
    }
    out.append('\n');
}
```

Rectangle par ye theek hai. **Lekin ye galat jawab deta hai!** Example 2 dekho. Row 1 ki lambai 3 hai, to loop `j = 0, 1, 2` chalta hai. `j = 1` par ye `rows[1][1]` padhta hai, par team 2 ki row ki lambai 1 hai. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai, ek runtime error. Python me `row[j]` `IndexError` deta hai. C++ me `vector` ke end se aage `rows[i][j]` **undefined behaviour** hai: ye kachra number print kar sakta hai, ya crash. Aur jab row 1 sabse chhoti ho, jaise Example 3 me, to ye loop kam lines print karta hai aur bina kisi error ke data kho deta hai.

Doosra galat mod hai sheet ko square maanna: `r` lines print karo, har team ki 1, aur har row ke liye `j < length` check karo. Example 3 ise tod deta hai: 2 teams, par 3 lines chahiye, to time 3 kho jaata hai. Aur 2 runners wali 3 teams par ye teesri line khaali print karta hai.

> **Note:** C++ me `v.at(j)` index check karta hai aur kachra padhne ki jagah `out_of_range` throw karta hai. Ye `v[j]` se thoda dheema hai, par test karte waqt ye chupe bug ko saaf error bana deta hai.

**Python, JavaScript aur C ka kya?** Python me `cols` lists ki list hai, aur `append` amortised O(1) hai. JavaScript arrays bhi `push` se aise hi badhte hain. C me badhne wala vector nahi hai, isliye C reference 2 passes karta hai. Pehla pass ginta hai ki har nayi row ko kitne items milenge. Phir har nayi row ko 1 flat array ka apna hissa milta hai, aur doosra pass un hisson ko row ke order me bharta hai. Yahi kaam `vector<vector<int>>` hamare liye karta hai, yahan haath se.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya output lines ki ginti **sabse lambi** row ki lambai hai, padhte waqt nikali hui, na ki `r` aur na row 1 ki lambai?
- Kya nayi row `j` **tab banti hai jab `j` nayi rows ki ginti ke barabar ho**, aur banne se pehle kabhi padhi nahi jaati?
- Kya purani rows **upar se neeche** padhi ja rahi hain, taaki har nayi row team ke order me rahe?
- Kya har nayi row **push_back / add aakhir me** use karti hai, aage insert kabhi nahi?
- Kya input tez padha ja raha hai? 10^5 rows ho sakti hain. C++ reference poora input 1 `fread` se padhta hai. Java reference `DataInputStream` se bytes padhta hai aur `Scanner` se bachta hai, jo dheema hai.
- Kya output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

C++ aur Java code line by line milte hain. C++ me `cols.emplace_back()` aur Java me `cols.add(new ArrayList<>())` dono ek khaali nayi row jodte hain. Phir `cols[j].push_back(x)` aur `cols.get(j).add(x)` time jodte hain. Bahar wala loop rows order me padhta hai, to team order rakhne ke liye aur kuch nahi chahiye.

> **Note:** C++ me loop `for (const vector<int>& col : cols)` har nayi row **reference se** leta hai. `&` ke bina loop ka har round pehle poori nayi row copy karta. Java me `for (ArrayList<Integer> col : cols)` hamesha reference hai, kyunki Java me object type ke variables references hote hain.

## Jaancho aur seekho

Chalo code ko ek chhoti sheet par chalate hain: rows `5 8 2`, `9` aur `4 6`. Hum nayi rows ko badhte aur phir print hote dekhte hain.

[[visual:turn-dry-run]]

Row 1 3 nayi rows banati hai, jinme 5, 8 aur 2 hain. Row 2 bas nayi row 1 me 9 jodti hai. Row 3 nayi row 1 me 4 aur nayi row 2 me 6 jodti hai. Output hai `5 9 4`, phir `8 6`, phir `2`.

**Time complexity:** O(r + cells). Har cell ek baar padha aur ek baar push hota hai, aur har push amortised O(1) hai. Nayi row banana O(1) hai aur zyada se zyada `c` baar hota hai. Print har cell ek baar likhta hai. Brute force se milao: O(r · c), 1 lambi row aur 50000 chhoti rows wali sheet par lagbhag 2.5 · 10^9.

**Space complexity:** nayi rows aur output ke liye O(cells).

Dilchasp observations:

- **Input ka order hamare liye sorting kar deta hai.** Rows upar se neeche padhna aur sirf aakhir me jodna har nayi row ko team order me rakhta hai.
- **Container aakaar se milta hai.** Jagged sheet ko lists ki list chahiye, jisme har andar wali list ki apni lambai ho. Fixed `R × C` array rectangle par majboor karta hai.
- **Kul cells ki seema hi samasya ka asli size hai.** Kaam cells se gino, rows guna columns se nahi.

Humne kaise test kiya:

- Brute force, jo rectangle tak bharta hai, ne har chhota test jaancha.
- Jin tests me row 1 sabse lambi, sabse chhoti, ya baaki jaisi hai, wo "row 1 ki lambai" wali galti pakadte hain.
- Columns se zyada rows, aur rows se zyada columns wale tests "square" wali galti pakadte hain.
- 50001 rows lambai 1 ki aur 1 row lambai 49999 ki wali sheet kisi bhi `rows × columns` loop ko lagbhag 2.5 · 10^9 steps bana deti hai.
- Sabse bade cases: lambai 1 ki 10^5 rows (1 output line), aur lambai 10^5 ki 1 row (10^5 output lines).

Aam galtiyan:

- Columns ki ginti row 1 se lena.
- `r` lines print karna, jaise sheet square ho.
- Bina check kiye `rows[i][j]` padhna ki row `i` itni lambi hai ya nahi.
- Fixed `R × C` array banana, jo lambi patli sheet ke liye memory me nahi aata.
- Jis team me runner `j` nahi hai uske liye khaali jagah ya 0 print karna.

Is chapter ki related problems: `row-and-column-sums` (ek poora grid jo rows aur columns dono se padha jaata hai) aur `insert-at-positions` (jahan vector ke beech jodna O(n) padta hai, jisse humne yahan bachaav kiya).

Interview follow-ups:

- **Agar nayi sheet ko ek baar aur ghumao to?** Purani sheet wapas tabhi milti hai jab purani rows sabse lambi se sabse chhoti tak sorted thi. Warna beech ki chhoti row "neeche khisak" jaati hai. Example 1 aazmao: output ko phir ghumane par rows ki lambai 5, 3, 2, 1 aati hai, 3, 1, 5, 2 nahi.
- **Agar sheet poora `n × n` square ho aur memory kam ho to?** Use wahi ghumao: har pair `i < j` ke liye `a[i][j]` ko `a[j][i]` se swap karo. Ye n · (n − 1) / 2 swaps hain aur koi extra sheet nahi.
- **Agar judges khaali jagah rakhna chahein, taaki har line me `r` jagah ho to?** Tab jawab sach me `r · c` jagahon ka rectangle hai, aur output ka size hi `r · c` hai. Gayab runner ke liye `-` print karo.
- **Agar rows ek ek karke aayein aur nayi row 1 jaldi se jaldi print karni ho to?** Nahi kar sakte: aakhri team bhi nayi row 1 me jodti hai. Har nayi row aakhri row padhne ke baad hi final hoti hai.

**Revision card:** `vector<vector<int>>` / `ArrayList<ArrayList<Integer>>`, rows upar se neeche padho, nayi row `j` tab banao jab pehli baar chahiye, har item nayi row `j` ke aakhir me push karo, O(r + cells).

**Jagged sheet ko jagged rows wala container chahiye. Har nayi row ko uske aakhir me badhne do, kaam cells se gino, aur kabhi mat maano ki saari rows ki lambai ek hai.**
