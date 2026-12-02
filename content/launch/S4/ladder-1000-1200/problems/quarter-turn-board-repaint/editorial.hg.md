## Samasya

**`0` aur `1` squares ka ek `n` x `n` board diya hai. Kam se kam kitne squares flip karne honge taaki 90 degrees ghumaane ke baad board bilkul same dikhe, ye dhoondho.**

```
Input:
3
011
100
111

Output:
2
```

Quarter turn me 4 kone ek doosre ki jagah ghoomte hain, aur wo `0, 1, 1, 1` hain: `0` ko flip karo. Kinaaron ke beech wale 4 squares bhi ek doosre ki jagah ghoomte hain, aur wo `1, 0, 1, 1` hain: `0` ko flip karo. Centre square apni jagah par ghoomta hai. To 2 flips kaafi hain, aur isse kam se kaam nahi chalega.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki "quarter turn ke baad same dikhe" asal me kya maangta hai.

Board ko 90 degrees clockwise ghumao. Jo square row `i`, column `j` (0-based) par tha wo row `j`, column `n - 1 - i` par aata hai. Ise top-left kone par check karo: `(0, 0)` `(0, n - 1)` par jaata hai, top-right kona. Clockwise turn ke liye ye sahi hai. "Turn ke baad same" ka matlab: har square ke liye, jo rang kisi jagah par aata hai wo us rang ke barabar hai jo wahan pehle se tha.

Ab wo details jo output tay karti hain:

- **Clockwise ya anticlockwise se fark nahi padta.** Agar board apne clockwise turn ke barabar hai, to 3 baar aur ghumaane par dikhta hai ki wo apne anticlockwise turn ke barabar bhi hai. To dono niyam same boards dete hain.
- **Half turn ke baad same hona kaafi nahi.** Half turn sirf ek square ko saamne wale se jodta hai. Quarter turn zyada sakht hai, jaise Example 2 dikhata hai.
- **Hum flips ginte hain, kaunse squares nahi.** Flips ke kai sets best ho sakte hain; hum sirf kitne, wo print karte hain.
- **Odd board ka centre kabhi nahi hilta.** Uska rang kuch bhi ho sakta hai.
- **0 ek sahi jawab hai.** Jo board pehle se symmetric hai use koi flip nahi chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and the board -> find which squares must match -> for each such set, flip the cheaper side -> print the total
```

> **Note:** Jab samasya kahe "kisi move ke baad same", to 1 element ko move ke through baar baar follow karo jab tak wo wapas na aa jaaye. Jin jagahon par wo jaata hai un sab par same value honi chahiye. Wahi set samasya ki asli unit hai.

### Input ke baare me sawaal

- Board kitna bada hai? **1 x 1 se 900 x 900 tak,** yaani 810000 squares tak.
- Square me kya hai? **Sirf `0` ya `1`,** har row ek string ki tarah bina spaces ke.
- Kya board hamesha square hai? **Haan,** `n` characters ki `n` rows. Non-square board ka quarter turn to shape bhi same nahi rakhta.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n² / 2`,** yaani `n = 900` ke liye 405000. `int` me aa jaata hai.
- Kya ye 0 ho sakta hai? **Haan,** jab board pehle se symmetric ho, jaise 1 x 1 board.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi auzaar ka naam nahi leta. Clue shabd **turn** hai. Chapter "Matrix patterns" me humne matrix ko in place ghumaaya tha, aur wahan khaas baat ye thi ki quarter turn squares ko **4 ke cycles** me ghumaata hai: `(i, j) → (j, n-1-i) → (n-1-i, n-1-j) → (n-1-j, i) → (i, j)`. Agar board ko turn ke baad same dikhna hai, to cycle ke saare 4 squares ka rang same hona chahiye. To board chhote, alag alag groups me bant jaata hai, aur har group ko alag se theek kiya ja sakta hai.

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `011 / 100 / 111` → `2`.

**Kyun ye example?** Ye odd hai, to isme ek centre hai jo nahi hilta. 4 ke dono groups me 3 dark squares aur 1 light hai, to har ek ka kharcha theek 1 flip hai, light square.

**Example 2:** `10 / 01` → `2`.

**Kyun ye example?** Ise aadha ghumao to wahi board milta hai: `(0, 0)` aur `(1, 1)` dono dark hain. Par quarter turn dark aur light ko badal deta hai. 4 squares 1 group hain jisme har rang ke 2 hain, to hum 2 flip karte hain, ya to 2 dark ya 2 light. Jo hal sirf half turn check karta hai wo 0 print karta hai.

**Example 3:** `1` → `0`.

**Kyun ye example?** Sabse chhota board. Wo khud apna centre hai, to kabhi kuch badalna nahi padta.

Chalo Example 1 par index 0 se shuru karke kone `(0, 0)` ko follow karte hain. `n = 3` ke saath:

- `(0, 0)` `(0, 2)` par jaata hai, phir `(2, 2)` par, phir `(2, 0)` par, phir wapas `(0, 0)` par.
- Unke rang `g[0][0] = 0`, `g[0][2] = 1`, `g[2][2] = 1`, `g[2][0] = 1` hain.
- Unhe barabar karne ke liye hum saare 4 ko light kar sakte hain (3 flips) ya saare 4 ko dark (1 flip). 1 lo.

Ab `(0, 1)` ko follow karo: wo `(1, 2)`, phir `(2, 1)`, phir `(1, 0)` par jaata hai. Rang `1, 0, 1, 1`: phir 1 flip. Centre `(1, 1)` `(1, 1)` par jaata hai. Total: 2.

Observations:

- **Har square theek 1 group me hai.** Groups overlap nahi karte, to unke kharche seedhe jud jaate hain.
- **`k` dark squares wale 4 ke group ka kharcha `min(k, 4 - k)` hai.** Minority ko flip karo. 2 aur 2 par dono taraf 2.
- **Odd board ka centre 1 ka group hai.** Uska kharcha 0 hai.
- **`n` x `n` board me lagbhag `n² / 4` groups hain.** Har group par thoda sa kaam.

### Brute force

Sabse seedha idea jo saaf taur par sahi hai: flip karne ke har set ko aazmao, chhote sets pehle, aur us pehle set par ruk jao jo board ko uske turn ke barabar bana de.

```
for k = 0, 1, 2, ...:
    for every set of k squares:
        flip them
        if board equals its quarter turn: print k, stop
        flip them back
```

Ye sahi hai kyunki ye sets ko size ke order me aazmaata hai, to jo pehla chal jaaye wahi sabse chhota hai. Par `2^(n²)` sets hain. 4 x 4 board ke liye ye 65536 hai, theek hai. 5 x 5 board ke liye ye lagbhag 3.3 · 10^7 sets hain, har ek 25 kadam me check. 900 x 900 ke liye is number me 240000 se zyada digits hain. Yahi hamara `brute.py` hai, aur chhote tests uske liye `n ≤ 4` rakhte hain.

Ek beech ka idea hai jo bahut log pehle aazmaate hain: "board ko ghumao, jo squares original se alag hain unhe gino, aur unhe flip karo". Example 2 par ghooma hua board `01 / 10` saare 4 squares me alag hai, to ye 4 print karta hai, par 2 kaafi hain. Ek square flip karne se uski tulna apne cycle ke 2 padosiyon se badalti hai, sirf 1 se nahi, to differences flips nahi ginte.

> **Note:** Saare subsets par brute force tabhi accha checker hai jab tak wo chhota rahe. Ise `n ≤ 4` wale kai boards par fast idea test karne ke liye use karo, jahan ye har group shape cover karta hai: kone, kinaare, aur odd centres.

### Optimal

Har group azaad hai, aur group ka kharcha `min(dark, light)` hai. To:

```
answer = sum over all groups of min(k, 4 - k)
```

Har group ko ek baar kaise dekhein? 2 saaf tareeke hain.

**Tareeka 1: 1 quarter par loop.** `0 ≤ i < n / 2` aur `0 ≤ j < (n + 1) / 2` (integer division) wale squares me 4 ke har group ka theek 1 square hai. Odd board ka centre chhoot jaata hai, jo theek hai kyunki uska kharcha 0 hai.

**Tareeka 2: har square par loop aur 4 se bhaag.** Har square ke liye uske group ke dark squares gino aur `min(k, 4 - k)` jodo. 4 ka group apne saare 4 squares se pahuncha jaata hai, to wo 4 baar judta hai; centre `min(0, 4)` ya `min(4, 0)` jodta hai, jo dono taraf 0 hai. Total ko 4 se bhaag dene par jawab milta hai.

Tareeka 2 me galti karna mushkil hai, kyunki check karne ko quarter ki seemaayein nahi hain, to hamara code yahi use karta hai. Kharcha har square par 4 lookups hai, `n = 900` ke liye lagbhag 3.2 · 10^6, jo kuch bhi nahi.

Chalo group ki 4 positions ek baar aur check karte hain. Clockwise, `(i, j)` `(j, n - 1 - i)` par jaata hai. Ise phir `(j, n - 1 - i)` par lagao: row `n - 1 - i` ban jaati hai, column `n - 1 - j`. Phir: `(n - 1 - j, i)`. Phir: `(i, j)`. To `(i, j)` ka group hai:

```
(i, j), (j, n - 1 - i), (n - 1 - i, n - 1 - j), (n - 1 - j, i)
```

Example 1 ko Tareeke 2 se chalao. `(0, 0)` ke liye group `(0,0), (0,2), (2,2), (2,0)` hai, 3 dark ke saath: 1 jodo. `(0, 1)` ke liye group `(0,1), (1,2), (2,1), (1,0)` hai, 3 dark ke saath: 1 jodo. Centre ke alawa 8 squares har ek 1 jodte hain, aur centre 0 jodta hai. Total 8, aur `8 / 4 = 2`.

**Ye sahi kyun hai?** Quarter turn squares ka ek permutation hai, jo 4 lambai ke alag alag cycles se bana hai (aur centre, 1 lambai ka cycle). Board apne turn ke barabar theek tab hai jab har cycle 1 rang ka ho. 1 cycle ke flips kisi doosre cycle par asar nahi daalte, to sabse sasta repaint har cycle ke sabse saste repaint ka jod hai, aur cycle ke liye wo hai "minority ko flip karo". Tareeka 2 har cycle ka kharcha 4 baar aur centre ka 0 jodta hai, to `total / 4` wahi jod hai.

Ab lalchaane wale galat mod.

Pehla hai Tareeka 2 use karna aur bhaag bhool jaana. Example 1 par program 8 print karta hai. **Par ye galat jawab deta hai!** Board ko sirf 2 flips chahiye. Seekh: jab group ke har member par loop chalao, to likh lo ki har group kitni baar gina jaata hai.

Doosra hai sirf half turn check karna: har square ko `(n - 1 - i, n - 1 - j)` se compare karo, alag pairs gino, aur har pair ka 1 square flip karo. Ye symmetry jaisa lagta hai, aur Example 1 par ye sahi jawab, 2, bhi print karta hai. Example 2 par ye 0 print karta hai, kyunki `10 / 01` half turn ke baad same hai. Half turn pairs banata hai, par quarter turn 4 ke groups, aur group ke andar ke pairs har ek theek dikh sakte hain jabki group theek nahi.

Teesra hai har group ko 1 chune hue square ki copy se theek karna, jaise top-left quarter wala. Ye dhyaan se kiye in-place rotation jaisa lagta hai. Board `0111 / 1111 / 1111 / 1111` par top-left square akela light hai, aur use copy karna uske group ke baaki 3 ko repaint karta hai. Sirf use flip karna 1 ka padta hai. Hamesha minority flip karo.

**C++: har square apna group dekhta hai, phir 4 se bhaag.**

```cpp
int n;
cin >> n;
vector<string> g(n);
for (auto &row : g) cin >> row;
long long total = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        int ones = (g[i][j] == '1') + (g[j][n - 1 - i] == '1') +
                   (g[n - 1 - i][n - 1 - j] == '1') + (g[n - 1 - j][i] == '1');
        total += min(ones, 4 - ones);
    }
cout << total / 4 << "\n";
```

`g[i][j] == '1'` jaisa comparison `true` ya `false` hai, jise C++ 1 ya 0 ki tarah jodta hai. Saare 4 indices `0..n - 1` me rehte hain kyunki `i` aur `j` rehte hain.

**Java: wahi, `char[][]` rows ke saath.**

```java
int n = in.nextInt();
char[][] g = new char[n][];
for (int i = 0; i < n; i++) g[i] = in.next().toCharArray();
long total = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        int ones = (g[i][j] == '1' ? 1 : 0) + (g[j][n - 1 - i] == '1' ? 1 : 0)
                + (g[n - 1 - i][n - 1 - j] == '1' ? 1 : 0) + (g[n - 1 - j][i] == '1' ? 1 : 0);
        total += Math.min(ones, 4 - ones);
    }
System.out.println(total / 4);
```

Java booleans nahi jodta, to har test `? 1 : 0` ban jaata hai. Har row ko `in.next()` aur `toCharArray()` se padhna 900 characters ki 900 rows ke liye input fast rakhta hai.

## Code likho

Agar groups saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya turn map `(i, j) → (j, n - 1 - i)` hai, aur kya group ke 4 squares 4 images hain?
- Kya tum minority flip karte ho, `min(k, 4 - k)`, 1 square copy nahi?
- Agar har square par loop chalaate ho, to kya 4 se bhaag dete ho? Agar 1 quarter par loop chalaate ho, to kya seemaayein `i < n / 2` aur `j < (n + 1) / 2` hain?
- Kya odd `n` chalta hai, centre ke 0 kharche ke saath?
- Kya `n = 1` 0 print karta hai?

[[code-tabs]]

Saare 5 programs Tareeka 2 use karte hain: har square ke liye uske group ke dark squares ginte hain, sasti taraf jodte hain, aur total ko 4 se bhaag dekar print karte hain. Total zyada se zyada `4 · 405000` hai, to `int` bhi chal jaata; C++, Java aur C aadat se 64-bit use karte hain. C har row ko 902 characters ke fixed buffer me padhta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki har square apne group ka kharcha kaise batata hai.

[[visual:turn-groups-dry-run]]

Centre ke bahar ke saare 8 squares aise group me hain jisme 3 dark squares hain, to har ek 1 jodta hai. Centre ka group sirf wo khud hai aur 0 jodta hai. Total 8 dono 2 groups me se har ek ko 4 baar ginta hai, aur `8 / 4 = 2`.

**Time complexity:** O(n²): `n²` squares me se har ek ke liye 4 lookups, `n = 900` ke liye lagbhag 3.2 · 10^6. Subset brute force `O(2^(n²) · n²)` hai.

**Space complexity:** khud board ke liye O(n²); aur kuch nahi.

Dilchasp observations:

- **Move ke under symmetry = move ke groups.** 1 element ko tab tak follow karo jab tak wo laut na aaye; wo set ek jaisa hona chahiye.
- **Groups azaad hain, to kharche judte hain.** Koi flip ek saath 2 groups ki madad nahi karta.
- **Group ka sabse sasta fix "minority flip karo" hai.** Ye wahi majority niyam hai jo palindrome ko pairs se theek karne me hota hai, bas 4 ke groups ke saath.
- **Har group ko 4 baar ginna theek hai agar bhaag do.** Ye aksar 1 quarter ki sahi loop seemaayein nikaalne se aasaan hai.

Humne kaise test kiya:

- Subset brute force ne `n ≤ 4` wala har board check kiya: har shape ke kone, kinaare aur centres.
- Aise boards jo half turn ke baad same hain par quarter turn ke baad nahi, 900 x 900 tak, half-turn shortcut ke khilaaf.
- Aise boards jahan har group me 1 rang ke 3 hain aur alag square random jagah par hai, top-left quarter samet, 1 square copy karne ke khilaaf.
- Pehle se symmetric boards (jawab 0), odd size ke chessboards, aur sabse bada sambhav jawab, 405000.
- Odd size ke boards, taaki centre hamesha maujood ho, aur `n = 1`.

Common mistakes:

- Jab har square apna group dekhe tab `/ 4` bhoolna. Ye ginti ki chook hai, **off-by-one** parivaar ke kareeb: loop har group ko 1 baar se zyada ginta hai.
- Sirf half turn check karna: "quarter turn" ko galat padhna. 4-cycle `(i, j) → (j, n - 1 - i)` chapter "Matrix patterns" se aata hai, jahan isne matrix ko in place ghumaaya tha.
- Minority flip karne ki jagah har group ke 1 square ka rang copy karna.
- Tareeka 1 me galat quarter seemaayein, jaise odd `n` ke liye `j < n / 2`, jo quarter ka beech wala column chhod deta hai. Tareeka 2 is sawaal se bachata hai.
- Ghoome hue board se alag squares gin kar wahi print karna.

Is ladder ke related problems: `mela-drone-x-view` (`i + j` aur `i - j` se naam di gayi grid lines), `same-house-neighbour-queries` (tay karo ki har pair kis position ka hai), aur `whole-strip-beats-every-part` (ek chhota proof tay karta hai ki kya compare karna hai).

Interview follow-ups:

- **Agar board ko sirf half turn ke baad same dikhna ho?** Groups pairs `(i, j)` aur `(n - 1 - i, n - 1 - j)` ban jaate hain, har alag pair ka kharcha 1, aur odd board ka centre akela hai.
- **Agar use mirror me bhi same dikhna ho?** Mirror map `(i, j) → (i, n - 1 - j)` jodo. Square ko turns aur mirrors dono se follow karo: groups me ab 8 tak squares hain (diagonals aur beech ki lines par kam). Kharcha ab bhi "minority flip karo" hai.
- **Agar 2 ki jagah 3 rang hon?** Har group me sabse common rang rakho aur baaki repaint karo: kharcha = group size minus sabse badi rang ginti.
- **Agar dark square repaint karna light se mehenga ho?** Har group ke liye 2 choices seedhe compare karo: sab light ka kharcha `k · price_dark_to_light`, sab dark ka `(4 - k) · price_light_to_dark`. Chhota lo.

**Revision card:** `(i, j)` ka group = `(i, j), (j, n-1-i), (n-1-i, n-1-j), (n-1-j, i)`; kharcha `min(k, 4 - k)`; saare squares par jodo aur 4 se bhaag do; centre ka kharcha 0; O(n²).

**Jab kisi cheez ko move ke baad same dikhna ho, to 1 tukde ko move ke through tab tak follow karo jab tak wo ghar na laute; jin jagahon par wo jaata hai wo ek group hai, aur har group apni minority flip karke alag se theek hota hai.**
