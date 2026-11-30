## Samasya

**Hume ek `n × m` grid milta hai. Use 90 degree clockwise ghumakar print karo: ek naya grid jisme `m` rows aur `n` columns hain.**

```text
Input          Output
2 3            4 1
1 2 3          5 2
4 5 6          6 3
```

Grid me 2 rows aur 3 columns hain, to jawab me 3 rows aur 2 columns hain. Nayi row 0 purana column 0 hai, neeche se upar padha hua: `4`, phir `1`. Nayi row 1 `5`, `2` hai, aur nayi row 2 `6`, `3`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Rotation ko man me sochna aasan hai aur code me bigaadna bhi aasan. Yahan zyadatar galtiyan loops ki nahi hoti: wo galat taraf ghumane ki hoti hain, ya ye bhoolne ki ki shakal badal jaati hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Rotation ke liye teen baatein poochho: kis taraf, kitna, aur kya grid square hai? Jawab code badal dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Input ek `n × m` grid hai. Iska square hona **zaroori nahi**.
- Hum ise **90 degree clockwise**, yaani daayein ghumate hain. Baayein nahi.
- Jawab me **`m` rows aur `n` columns** hain. Ye zaroori hai: shakal badalti hai. Chaudi photo lambi ban jaati hai.
- Hum ek **naya grid** lautate hain. `g` ko usi jagah badalne ki zaroorat nahi.
- Naya grid row-dar-row print hota hai, numbers single spaces se alag.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<vector<int>> rotateClockwise(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    vector<vector<int>> res(m, vector<int>(n));   // m rows, n columns
    // fill res
    return res;
}
```

Abhi nahi pata ki `res` kaise bharna hai. Par sabse zaroori line humne likh di: `res` me `n` numbers ki `m` rows hain. Is line ko sahi rakhne se bugs ki ek poori kism bach jaati hai.

### Grid ke baare me sawaal

- Kya grid ek akela cell ho sakta hai? **Haan**. Wo waisa hi rehta hai.
- Kya ye ek row ya ek column ho sakta hai? **Haan**. `m` ki row `m` ka column banti hai, aur `n` ka column `n` ki row.
- Kitna bada ho sakta hai? **Zyada se zyada `10^5` cells**, `n` aur `m` dono `500` tak.
- Kaunsi values? **`0` se `255`**. Values kabhi nahi badalti; sirf unki jagah badalti hai.

### Output ke baare me sawaal

- Kitni lines? **`m`**, har nayi row ke liye ek.
- Har line me kitne numbers? **`n`**.
- Kya hisaab lagate hue print kar sakte hain? Haan, par naya grid lautakar baad me print karna function ko saaf aur test karne layak rakhta hai.

> **Note:** "Values kabhi nahi badalti, sirf jagah" hi is samasya ki chaabi hai. Hum kuch calculate nahi karte. Hum har naye cell ke liye sirf ek sawaal ka jawab dete hain: **ye kis purane cell se aata hai?**

Ab hume input aur output samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 2 3
4 5 6          ->  4 1
                   5 2
                   6 3
```

**Kyun ye example?** Ye sabse chhota grid hai jo square nahi hai, isliye shakal ka badalna dikhata hai. Chhahon numbers alag hain, to hum theek dekh sakte hain ki har ek kahan jaata hai.

```text
10 20 30
40 50 60
70 80 90       ->  70 40 10
                   80 50 20
                   90 60 30
```

**Kyun ye example?** Square grid, to shakal wahi rehti hai. Ye kono ko ghoomte dikhata hai: neeche-baayein ka `70` upar-baayein jaata hai, `10` upar-daayein. Aur beech wala `50` ruka rehta hai.

```text
1
2
3
4              ->  4 3 2 1
```

**Kyun ye example?** Ek akela column. Jab ise daayein ghumate hain, to neeche wala cell baayein pahunchta hai. Ye us code ko pakadta hai jo sirf rows aur columns badalta hai, jo `1 2 3 4` print karega.

```text
1 2 3 4        ->  1
                   2
                   3
                   4
```

**Kyun ye example?** Ek akeli row. Upar-baayein ka `1` naye grid ke upar-daayein jaata hai, jo ek column ke liye bas upar hai. Yahan rows aur columns ka seedha badalna **kismat se** sahi jawab deta hai, isliye ye example akele us galti ko nahi pakad sakta. Ye jaanna accha hai ki kaunse examples kamzor hain.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, square nahi hai, aur har value alag hai.

Kuch observations:

- Har purana cell theek ek naye cell me jaata hai. Na kuch khota hai, na kuch judta hai.
- Pehla example phir dekho: nayi row 0 `4 1` hai. Ye purana **column 0** (`1`, `4`) hai, **neeche se upar** padha hua. Nayi row 1 `5 2` hai: purana column 1 neeche se upar. To **nayi row `i` purana column `i` hai, upar ki taraf padha hua**.
- Purane column `i` me `n` cells hain, isliye har nayi row me `n` numbers hain. Aur `m` purane columns hain, isliye `m` nayi rows hain. Ye nayi shakal `m × n` se milta hai.
- Har cell ko likhne ke liye kam se kam ek baar chhoona padega, isliye `O(n · m)` se behtar nahi ho sakta.

### Brute force

Rotation ko ek kadam me sochna mushkil hai, to chalo ise do aise kadamon me baantte hain jo lesson se pata hain.

Kadam 1, **transpose**: rows columns ban jaati hain. `m` rows aur `n` columns wala `t` banao, aur `t[c][r] = g[r][c]` set karo. Pehle example par:

```text
1 2 3          1 4
4 5 6    ->    2 5
               3 6
```

Kadam 2, `t` ki **har row ulti karo**: `1 4` `4 1` ban jaata hai, aur aise hi aage.

```text
1 4            4 1
2 5      ->    5 2
3 6            6 3
```

Yahi jawab hai. Code me:

```python
t = [[0] * n for _ in range(m)]
for r in range(n):
    for c in range(m):
        t[c][r] = g[r][c]
for row in t:
    row.reverse()
```

Ye kyun kaam karta hai? Transpose purane column `i` ko nayi row `i` me daalta hai, par **upar se neeche** ke kram me. Hume **neeche se upar** chahiye, aur row ulti karna theek yahi sudhaarta hai.

Ye sahi hai, aur `O(n · m)` hai. Ye accha hal hai, aur yaad rakhna aasan hai: **clockwise = transpose, phir har row ulti.** Iska bas itna kharcha hai ki ye grid ko do baar chalta hai aur ulta karne ke liye ek aur pass chahiye.

Ek galat raasta jo yahin dekhna chahiye: agar kadam 1 ke baad ruk gaye, to hamare paas sirf **transpose** hai. Pehle example par ye `1 4 / 2 5 / 3 6` print karta hai, jo diagonal ke aar-paar mirror hai, ghumana nahi. Ek akeli row par ye sahi bhi dikhta hai, aur isi tarah ye bug jaldi wale test se bach nikalta hai. **Seekh: akela transpose rotation nahi hai; use doosra kadam chahiye.**

### Optimal

Kya hum har naya cell ek kadam me likh sakte hain? Hume ek formula chahiye: naya cell `(i, j)` kis purane cell se aata hai?

Observation se, nayi row `i` purana column `i` hai. To purana **column** `i` hai.

Purani **row** kaunsi? Nayi row `i` purane column `i` ko neeche se upar padhti hai. To iska pehla number (`j = 0`) neeche wali row, `n - 1`, se aata hai. Doosra number (`j = 1`) row `n - 2` se aata hai. Aam taur par, jagah `j` row `n - 1 - j` se aati hai.

Chalo ise equation ki tarah likhte hain:

```text
res[i][j] = g[n - 1 - j][i]
```

Bharosa karne se pehle ise ek cell par jaanch lete hain. Pehle example me `n = 2`. Naya cell `(0, 0)` `4` hona chahiye. Formula kehta hai `g[2 - 1 - 0][0] = g[1][0] = 4`. Sahi. Naya cell `(2, 1)` `3` hona chahiye. Formula kehta hai `g[2 - 1 - 1][2] = g[0][2] = 3`. Sahi.

Chalo jo mila uska recap karte hain:

1. Naye grid me `m` rows aur `n` columns hain.
2. Nayi row `i` purana column `i` hai, neeche se upar padha hua.
3. To `res[i][j] = g[n - 1 - j][i]`, `i` `0` se `m - 1` tak aur `j` `0` se `n - 1` tak.

Python me:

```python
def rotate_clockwise(g):
    n = len(g)
    m = len(g[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            res[i][j] = g[n - 1 - j][i]
    return res
```

Loop ki seemaayein dekho: `i` **nayi** rows par chalta hai, isliye `m` tak jaata hai, aur `j` **naye** columns par, isliye `n` tak. Loops naye grid ke hisaab se chalte hain, aur formula purane grid me peeche pahunchta hai.

Chalo `1 2 3 / 4 5 6` par haath se chalate hain, `i = 0` se shuru karke. Yahan `n = 2`, `m = 3`.

- `i = 0`: `j = 0`: `res[0][0] = g[1][0] = 4`. `j = 1`: `res[0][1] = g[0][0] = 1`. Nayi row 0 `4 1` hai.
- `i = 1`: `j = 0`: `res[1][0] = g[1][1] = 5`. `j = 1`: `res[1][1] = g[0][1] = 2`. Nayi row 1 `5 2` hai.
- `i = 2`: `j = 0`: `res[2][0] = g[1][2] = 6`. `j = 1`: `res[2][1] = g[0][2] = 3`. Nayi row 2 `6 3` hai.

Yahi expected output hai.

Chalo square example bhi jaanch lete hain, kyunki wahan kone turant bata dete hain ki disha sahi hai ya nahi. Yahan `n = 3`, `m = 3`.

- Naya cell `(0, 0)` `g[2][0] = 70` hai. Purana neeche-baayein naya upar-baayein bana. Badhiya.
- Naya cell `(0, 2)` `g[0][0] = 10` hai. Purana upar-baayein naya upar-daayein bana. Badhiya.
- Naya cell `(2, 2)` `g[0][2] = 30` hai. Purana upar-daayein naya neeche-daayein bana. Badhiya.
- Naya cell `(1, 1)` `g[1][1] = 50` hai. Odd size wale square ka beech kabhi nahi hilta.

Chaar chhote checks, aur har ek alag kona. Agar inme se koi fail hota, to ek bhi test likhne se pehle pata chal jaata ki formula galat hai.

Isi move ko dekhne ka ek doosra tareeka bhi hai, aur ye jaanna kaam ka hai kyunki kuch logon ko ye aasan lagta hai. "Naya cell `(i, j)` kahan se aata hai?" poochhne ki jagah poochho "purana cell `(r, c)` kahan jaata hai?". Purana column `c` nayi row `c` banta hai. Purani row neeche se padhi jaati hai, to neeche wali row `n - 1` jagah `0` par aati hai, aur row `r` jagah `n - 1 - r` par. To purana cell `(r, c)` naye cell `(c, n - 1 - r)` me jaata hai. Ise har purani value ko uski nayi jagah **push** karna kehte hain, jabki upar wala loop har nayi value ko uski purani jagah se **pull** karta hai. Push wale niyam me `i = c` aur `j = n - 1 - r` rakho, to wapas `r = n - 1 - j`, `c = i` milta hai: wahi formula. Dono sahi hain. Ek chuno, aur loop ki saari seemaayein usi ek nazariye me rakho.

Ab baaki galat raaston ko dekhte hain, kyunki har ek theek-thaak lagta hai.

**Galat raasta 2: galat taraf ghumana.** Formula `res[i][j] = g[j][m - 1 - i]` bhi `m × n` grid banata hai, aur ye asli rotation hai, par **baayein**. Pehle example par ye `3 6 / 2 5 / 1 4` deta hai. Har number maujood hai, shakal sahi hai, aur jawab phir bhi galat hai. **Seekh: formula likhne ke baad ek kona haath se jaancho. Clockwise ghumane me upar-baayein wala cell purana neeche-baayein hona chahiye.**

**Galat raasta 3: purani shakal rakhna.** `g` banane wali line copy karke `res` ko `n` rows aur `m` columns ka likh dena aasan hai. Square grid par ye nuksaan nahi karta, isliye square tests pass ho jaate hain. Pehle example par `res` me 2 rows hain, par loop rows 0, 1 aur 2 likhta hai. Java me ye exception phenkta hai, aur C++ me array ke bahar likhta hai, jo undefined behaviour hai. **Seekh: jab output ki shakal alag ho, to pehle uska size likho aur aise grid par test karo jo square nahi hai.**

**Galat raasta 4: `n - 1 - j` ki jagah `n - j`.** Neeche se ginna "row `n`" jaisa lagta hai, isliye log `g[n - j][i]` likh dete hain. `j = 0` par ye row `n` padhta hai, jo hai hi nahi: rows `0` se `n - 1` tak hain. Python me ye `IndexError` hai, aur C++ me ye kachra padhta hai. **Seekh: `n` boxes wali cheez ka aakhri index `n - 1` hai, aur "aakhir se `j`-th" `n - 1 - j` hai.**

> **Note:** Teeno galat solutions hamare kam se kam ek chhote example ko pass kar lete hain. Isiliye acche tests me ek non-square grid, ek akeli row, ek akela column, aur saare alag numbers hote hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `res` me `m` rows aur `n` columns hain, `n` aur `m` nahi? Haan.
- Kya `i` `m - 1` tak aur `j` `n - 1` tak jaata hai, naye grid ke hisaab se? Haan.
- Kya formula `g[n - 1 - j][i]` hai? Haan, aur humne ek kona haath se jaancha.
- Kya hum `m` lines print karte hain, har ek me `n` numbers aur single spaces, aakhir me koi space nahi? Haan.
- Kya hum `g` ko waisa hi chhodte hain? Haan. Hum sirf use padhte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ek formula dhoondhne aur use jaanchne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: har naya cell aur wo purana cell jahan se wo aata hai.

[[visual:rotate-grid-dry-run]]

### Time complexity kya hai?

Har naya cell ek baar likha jaata hai, aur aise `n · m` cells hain. To Time complexity `O(n · m)` hai. Do kadam wala brute force bhi `O(n · m)` hai, lagbhag dugne kaam ke saath.

### Space complexity kya hai?

Naya grid `O(n · m)` leta hai. Ye hume waise bhi chahiye, kyunki jawab ek naya grid hai. Uske alawa `O(1)` extra. Brute force bhi ek extra grid, `t`, use karta hai, jo jawab ban jaata hai.

### Dilchasp observations

- Humne loops **naye** grid par likhe aur har value purane se kheenchi. Purane grid par loop karke har value ko `res[c][n - 1 - r]` par bhejna bhi chalta hai. Dono theek hain; zaroori baat ek nazariya chunkar us par tike rehna hai.
- Rotation do aasan moves hain: ek transpose aur ek row reverse. Mushkil move ko jaani-pehchani moves me todna acchi aadat hai.
- Baayein ghumana transpose ke baad **columns** ulte karna hai (ya pehle har row ulti karo, phir transpose). Do baar daayein ghumana rows ulti karke phir har row ulti karne jaisa hai.
- Chaar baar daayein ghumane se asli grid wapas milta hai. Ye ek accha self-check hai jo tum apne code par chala sakte ho: ek random grid par apna function chaar baar bulao aur nateeje ko shuruaat se milao. Ye shakal wala bug bhi pakadta hai, kyunki galat shakal chaar ghumav nahi jhel sakti.

### Aam galtiyan

- Naya grid `m × n` ki jagah `n × m` banana.
- Transpose ke baad ruk jaana.
- `g[j][m - 1 - i]` se baayein ghuma dena.
- `n - 1 - j` ki jagah `n - j` lagana, jo aakhir se ek row aage padhta hai.
- Sirf square grids par test karna, jo shakal wala bug chhupa deta hai.

### Edge cases jo hamare tests jaanchte hain

Ek pixel, ek row, ek column, 2 × 2 grid, apne transpose ke barabar square grid, aise grids jahan har pixel ek jaisa hai, lambi aur chaudi photos, values 0 aur 255, aur lagbhag 10^5 pixels ke bade grids square, lambi aur chaudi shakal me.

### Interview follow-ups

- "Square grid ko **usi jagah** ghumao, bina naye grid ke." `j > i` ke liye `g[i][j]` aur `g[j][i]` ko swap karke usi jagah transpose karo (jaise `mirror-check` me), phir har row ko usi jagah ulta karo.
- "180 degree ghumao." Naya cell `(i, j)` purana cell `(n - 1 - i, m - 1 - j)` hai, aur shakal `n × m` hi rehti hai.
- "`k` quarter turns ghumao." Sirf `k % 4` maayne rakhta hai, kyunki chaar ghumav asli wapas de dete hain.

**Reflection se seekh purane idea se judti hai: rotation lesson ka transpose aur arrays chapter ka row reverse hai, aur jab humne ise ek formula me likha, to code do loops aur ek line ban gaya.**
