## Samasya

**Har board size `n` ke liye gino ki `n × n` board par `n` queens kitne tareekon se rakhi ja sakti hain taaki koi do attack na karein, aur aisa pehla board uski column list ke dictionary order me print karo, ya `none`.**

```text
Input        Output
3            2
4            2 4 1 3
6            4
2            2 4 6 1 3 5
             0
             none
```

Size 4 ke do boards hain, `2 4 1 3` aur `3 1 4 2`, aur dictionary order me pehla `2 4 1 3` hai. Size 6 ke sirf 4 boards hain. Size 2 ka koi nahi, to uski doosri line `none` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me search se pehle jawab ka roop tay karo. "Kya aapko saare boards chahiye, ginti, ya ek board?" aur "Agar ek board, to kaunsa?" Yahan ginti aur dictionary order ka pehla board chahiye. Ye jaldi poochhne se pata chalta hai ki search ko har board tak jaana hai (ginti ke liye), aur ki tries ka kram tay karta hai ki kaunsa board pehla hai.

Chalo statement ko uske **key hisson** me todte hain:

- Queen apni **row**, apne **column** aur apne **do diagonals** par attack karti hai. Koi do queens inme se kuch bhi share nahi kar sakti.
- To har row me **theek ek queen** hai. Board ko `n` columns ki list poori tarah batati hai, har row ka ek.
- Har size ke liye **do jawab** chahiye: boards ki **ginti**, aur column list ke dictionary order me **pehla** board.
- Dictionary order pehle row `1` ko tulta hai. Jis board ki pehli queen column `1` me hai wo us board se pehle aata hai jiski pehli queen column `2` me hai, aur aise hi aage.
- Output columns `1` se `n` use karta hai. Code `0` se `n − 1` use karta hai aur print karte waqt `1` jodta hai.
- Sizes **2 aur 3 ka koi board nahi**, aur output `0` aur `none` hai. Size **1 ka ek board hai**: ek akeli queen.
- `placeQueens` **recursive** hona chahiye, har call me ek row rakhe, aur teen mark arrays se **nayi queen ko turant check** kare.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int placeQueens(int r, int n, vector<int>& colOf, vector<bool>& colUsed, vector<bool>& d1, vector<bool>& d2,
                vector<int>& first) {
    // base case: r == n: every row has a queen: save the board if it is the first, return 1
    // for every column c from left to right: skip c if its column or a diagonal is marked
    //     place: colOf[r] = c, set the three marks; recurse on r + 1; clear the three marks
    // return the number of boards found below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (rows `0` se `r − 1` ki queens aur unke marks) aur bahar kya aata hai (ek ginti, aur shayad pehla board).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Ek queen, ek board.
- `n` kitna bada hai? **Zyada se zyada 10.** Sabse badi ginti 724 hai.
- Kya koi size dohra sakta hai? **Haan.** Har ek ka jawab alag se diya jaata hai.
- Kitne sizes? **Zyada se zyada 10.** To zyada se zyada das searches.

### Output ke baare me sawaal

- Har size ki kitni lines? **Do**: ginti, phir board ya `none`.
- Columns 0 se ya 1 se? **1 se.**
- Kya doosri line ke liye koi bhi board chalega? **Nahi.** Wo dictionary order me pehla hona chahiye.
- `none` kab hai? **Theek tab jab ginti 0 ho.**

> **Note:** Ginti aur pehla board ek hi search se aate hain. Board ke liye doosra search mat chalao. Agar columns left se right try hote hain, to search jis pehle board tak pahunchta hai wo pehle se hi dictionary order me pehla hai, to tumhe sirf pehli leaf yaad rakhni hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 1
1
1
```

**Kyun ye example?** Ye sabse chhota case hai aur wahi jise log yaaddasht se galat karte hain. "4 se neeche koi jawab nahi" 2 aur 3 ke liye sach hai, 1 ke liye nahi. Ek akeli queen ke paas attack karne ko kuch nahi.

```text
n = 3
0
none
```

**Kyun ye example?** Ye ek aisa search dikhata hai jo har jagah fail hota hai. Pehli queen kisi bhi column me rakho; doosri row me zyada se zyada ek surakshit column hai, aur teesri row me phir koi nahi. Ye hamare hand run aur dry run ka aadhaar hai, kyunki ye sirf 6 calls ke tree me har tarah ka dead end dikhata hai.

```text
n = 4
2
2 4 1 3
```

**Kyun ye example?** Ye 1 ke baad jawab wala sabse chhota board hai, aur iska pehla board column 1 se shuru **nahi** hota. 4 × 4 board ke kone ki queen bahut kuch rok deti hai. To "pehla board" ko sach me search chahiye: tum ise guess nahi kar sakte.

Kuch observations:

- **Har row me ek queen.** Row `0` ka column chunna, phir row `1` ka, aur aise hi aage, kabhi do queens ek row me nahi daalta. Ye board banane ke tareeke se hi pruning hai.
- **Columns:** size `n` ka ek boolean array `colUsed`.
- **Neeche-left jaane wala diagonal:** uski har cell ka `r + c` same hai. Values `0` se `2n − 2` tak chalti hain, to `d1` me `2n − 1` jagah hain, index `r + c`.
- **Neeche-right jaane wala diagonal:** uski har cell ka `r − c` same hai. Values `−(n − 1)` se `n − 1` tak chalti hain. Arrays me negative jagah nahi hoti, to hum `n − 1` se **khiskaate** hain: index `r − c + n − 1`, phir se `0` se `2n − 2` tak.
- In arrays ke saath nayi queen ka check teen lookups hai, `O(1)`, board par chahe kitni bhi queens hon.

Chalo size 4 ke board par khiskaana check karte hain, `2 4 1 3` ki cells par (yahan rows aur columns 0 se):

```text
cell (r, c)   r + c   r - c   r - c + 3
(0, 1)          1      -1        2
(1, 3)          4      -2        1
(2, 0)          2       2        5
(3, 2)          5       1        4
```

`r + c` ki chaaron values alag hain, aur `r − c` ki chaaron khiski hui values alag hain. Theek isiliye ye board surakshit hai.

### Brute force

Kyunki har row aur har column me ek queen hai, board columns ka ek **permutation** hai. Python ka `itertools.permutations(range(n))` saare `n!` list karta hai, aur dictionary order me. Permutation achha board hai jab uski `r + c` ki `n` values sab alag hon aur `r − c` ki `n` values sab alag hon. Achhe wale gino, aur pehla achha wala pehla board hai.

Chalo size 4 par haath se chalaate hain. Permutations aise shuru hote hain:

```text
(0, 1, 2, 3)   r - c = 0, 0, 0, 0       drop
(0, 1, 3, 2)   r - c = 0, 0, -1, 1      drop
(0, 2, 1, 3)   r - c = 0, -1, 1, 0      drop
...            every board with column 0 first fails
(1, 3, 0, 2)   r + c = 1, 4, 2, 5   r - c = -1, -2, 2, 1   keep: first board 2 4 1 3
...
(2, 0, 3, 1)   keep
...
count = 2
```

```python
good = [p for p in permutations(range(n))
        if len({r + p[r] for r in range(n)}) == n and len({r - p[r] for r in range(n)}) == n]
```

Ye hamara `brute.py` hai, aur ye sahi hai. Par ye sirf aakhir me check karta hai. `n = 10` ke liye ye 724 boards dhoondhne ke liye `10! = 3628800` permutations banata hai, aur 10 ke das sizes par ye 36 million hai. Ise "do queens attack karein to turant ruko" ka bhi koi idea nahi: permutation `(0, 1, ...)` do rows ke baad mar chuka hai, phir bhi is tarah shuru hone wale saare `8!` boards bante hain. To chalo row dar row search karte hain aur jis pal queen attack me ho, branch kaat dete hain.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `placeQueens(r)` har wo surakshit board ginta hai jiski rows `0` se `r − 1` pehle se rakhi queens hain, agar abhi tak koi board save nahi to unme se pehla save karta hai, aur ginti lautata hai. Ye maan sakta hai ki rakhi gayi queens ek doosre par attack nahi karti, aur teeno arrays theek wahi mark karte hain jis par wo attack karti hain.

Is vaade ke saath function chhota hai:

- **Base case:** `r == n`. Har row me queen hai, aur har queen rakhte waqt saari pehle ki queens ke khilaaf check hui thi. To ye ek surakshit board hai. Agar abhi tak koi board save nahi, to `colOf` save karo. `1` lautao.
- **Recursive case:** har column `c` ke liye `0` se `n − 1` tak: agar `colUsed[c]`, `d1[r + c]` ya `d2[r − c + n − 1]` laga hai, to **`c` ko turant chhodo**. Warna `colOf[r] = c` rakho, teeno marks lagao, `placeQueens(r + 1)` call karo, uski ginti `ways` me jodo, aur teeno marks hatao. `ways` lautao.

```python
def place_queens(r, n, col_of, col_used, d1, d2, first):
    if r == n:
        if not first:
            first.extend(col_of)
        return 1
    ways = 0
    for c in range(n):
        if col_used[c] or d1[r + c] or d2[r - c + n - 1]:
            continue
        col_of[r] = c
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = True
        ways += place_queens(r + 1, n, col_of, col_used, d1, d2, first)
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = False
    return ways
```

Ye phir se **choose, explore, unchoose** template hai. Choose: column likho aur teen marks lagao. Explore: agli row. Unchoose: teeno marks hatao. Hum `colOf[r]` clear nahi karte: usi row ka agla try use overwrite kar deta hai, aur `r` ke neeche ki rows likhe jaane se pehle kabhi padhi nahi jaati.

Ginti sahi kyun hai? Har leaf ek surakshit board hai, aur har surakshit board ek leaf hai. Koi bhi surakshit board lo: har row me uska column try hota hai, aur check paas karta hai, kyunki koi pehle ki queen use attack nahi karti. To search uske raaste neeche leaf tak jaata hai. Jo column hum chhodte hain wo kisi pehle ki queen ke attack me hai, to kisi surakshit board me wo nahi ho sakta.

Save hua board dictionary order me pehla kyun hai? Loop row `r` ke columns left se right try karta hai, aur vaade ke hisaab se column `c` ke neeche ke saare boards loop ke `c + 1` par jaane se pehle mil jaate hain. To leaves unki column lists ke dictionary order me milti hain. Pehli mili leaf pehla board hai.

Chhoti calls par bharosa kyun kar sakte hain? Khaali rows ki ginti dekho, `n − r`. Ek call sirf ek khaali row kam wali calls karti hai, aur `n` steps ke baad hum base case par pahunchte hain. Har unchoose arrays ko theek waisa wapas rakhta hai jaisa wo the, to agli call unhi marks se shuru hoti hai jo vaade ko chahiye. Ye phir se induction hai.

#### Size 4 ka recursion tree

Har node ab tak ke columns dikhata hai, output ki tarah 1 se. Jis node ke neeche koi child nahi wo dead end hai: uski agli row ka har column attack me hai.

```text
f(0) []
  f(1) [1]
    f(2) [1 3]            dead: row 2 has no safe column
    f(2) [1 4]
      f(3) [1 4 2]        dead: row 3 has no safe column
  f(1) [2]
    f(2) [2 4]
      f(3) [2 4 1]
        f(4) [2 4 1 3]    leaf: the first board
  f(1) [3]
    f(2) [3 1]
      f(3) [3 1 4]
        f(4) [3 1 4 2]    leaf
  f(1) [4]
    f(2) [4 1]
      f(3) [4 1 3]        dead
    f(2) [4 2]            dead
```

Tree me 17 calls aur 2 leaves hain. Bina kisi check ke, jo tree har row me kahin bhi queen rakhe uski `1 + 4 + 16 + 64 + 256 = 341` calls hoti. Checks ise 17 tak kaat dete hain.

#### Stack frames, step by step

Ye size 3 hai, pehle sample ka doosra size, jaisa call stack use dekhta hai. Rows aur columns 0 se, code ki tarah. `colOf` aur teeno arrays poore search me **shared** hain.

```text
f(r=0)              c = 0: safe, place (0,0): col 0, d1[0], d2[2] marked
  f(r=1)              c = 0: column used; c = 1: d2[2] used; c = 2: safe, place (1,2)
    f(r=2)              c = 0: column used; c = 1: d1[3] used; c = 2: column used; returns 0
  f(r=1)              clear (1,2); loop ends, returns 0
f(r=0)              clear (0,0); c = 1: safe, place (0,1)
  f(r=1)              c = 0: d1[1] used; c = 1: column used; c = 2: d2[1] used; returns 0
f(r=0)              clear (0,1); c = 2: safe, place (0,2)
  f(r=1)              c = 0: safe, place (1,0)
    f(r=2)              c = 0: column used; c = 1: d2[3] used; c = 2: column used; returns 0
  f(r=1)              clear (1,0); c = 1: d1[2] used; c = 2: column used; returns 0
f(r=0)              clear (0,2); loop ends, returns 0
```

Main function `0` print karta hai, aur kyunki koi board save nahi hua, `none`. Chhah calls, koi leaf nahi. Har clear apni call ke theek baad hai, to jab top call lautti hai, teeno arrays phir false hain, agle size ke liye taiyaar.

> **Note:** Arrays main function me har size ke liye naye banaye jaate hain. Agar tum saare sizes ke liye arrays ka ek set dobara use karo, to wo poore search ke baad bhi sahi hain, kyunki har mark hat gaya. Par sizes alag hain, aur `n = 4` ke liye size `2n − 1` ka array `n = 10` ke liye chhota hai. Unhe har size ke liye banao.

#### Ek galat mod jo dekhne layak hai

Pehli galti hai **ek diagonal bhool jaana**. Columns aur `r + c` check hote hain, par `r − c` ke liye koi array nahi. Size 2 try karo. Row 0 column 0 leti hai. Row 1 column 0 try karti hai (column used), phir column 1: column free, `r + c = 2`, mark nahi. Queen rakh di jaati hai, aur board `1 2` gina jaata hai. Par `(0, 0)` aur `(1, 1)` ki queens ek neeche-right diagonal par hain: dono ka `r − c = 0` hai. Program size 2 ke liye `1` aur `1 2` print karta hai, aur size 5 ke liye 10 ki jagah `23` boards. **Seekh: queen ki attack ki chaar lines hain. Har row me ek wali andar hi bani hai, aur baaki teeno ko apna-apna mark chahiye.**

Doosri galti **diagonal index** ki hai. Learner `d2[r − c]` likhta hai, negative index dekhta hai, aur use `abs(r − c)` se "theek" karta hai. Ab index array ke andar rehta hai, aur program crash nahi hota. Par `r − c = 1` aur `r − c = −1` do alag diagonals hain, aur `abs` unhe ek mark par daal deta hai. Upar ki table me board `2 4 1 3` dekho: uske `r − c` ki values `−1, −2, 2, 1` hain, aur `abs` ke saath `1, 2, 2, 1` ban jaati hain, to board do baar attack me dikhta hai. Size 4 ke dono boards kho jaate hain aur program `0` print karta hai. **Seekh: khiskaana alag values ko alag rakhta hai; `abs` nahi. `r − c + n − 1` use karo.**

Teesri galti **yaaddasht se shortcut** hai. "4 se chhote boards ka koi jawab nahi, to `n < 4` ke liye `0` aur `none` print karo." Ye 2 aur 3 ke liye sach hai, aur 1 ke liye galat, jahan ek queen ek board hai. **Seekh: jab koi khaas case jodo, to sabse chhota input uske khilaaf test karo. Yahan saada search pehle se har chhote size ka sahi jawab deta hai, to shortcut kuch nahi deta.**

Aakhri wala galat nahi, sirf dheema hai: **aakhir me check karna**. Lesson ne ise pehle hi tula tha, aur yahan hamare sizes ki poori table hai. Beech wala column ek aisa search hai jo har column me ek queen rakhta hai par diagonals ko aakhir tak nazarandaaz karta hai, jaise brute.

| n | boards | calls, har step par check | calls, sirf columns | calls, sirf aakhir me check |
|---|---|---|---|---|
| 4 | 2 | 17 | 65 | 341 |
| 6 | 4 | 153 | 1957 | 55987 |
| 8 | 92 | 2057 | 109601 | 19173961 |
| 10 | 724 | 35539 | 9864101 | 11111111111 |

Size 10 ke liye poore check ko 35539 calls chahiye; sirf-columns search ko lagbhag ek crore, aur sirf-aakhir search ko gyarah arab se zyada. **Seekh: har niyam jise tum jaldi test kar sakte ho, tree se ek guna hata deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case `r == n` hai, aur kya wo `1` lautata hai? Haan.
- Kya pehla board sirf tab save hota hai jab kuch save nahi? Haan, baad ki leaves use overwrite na karein.
- Kya columns `0` se `n − 1` tak, left se right chalte hain? Haan, isi se pehli leaf pehla board banti hai.
- Kya rakhne se pehle teeno marks check hote hain? Haan: `colUsed[c]`, `d1[r + c]`, `d2[r − c + n − 1]`.
- Kya shift `+ n − 1` hai, aur kya `d1` aur `d2` size `2n − 1` ke hain? Haan.
- Kya teeno marks call ke theek baad hat-te hain? Haan.
- Kya arrays har size ke liye naye bante hain? Haan.
- Kya board 1 se print hota hai, aur ginti 0 hone par `none` print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain, sizes 1 aur 3. Frames dikhate hain ki size 1 ki ek queen leaf tak pahunchti hai, phir size 3 ki queens apne columns try karti hain aur dead ends se takraati hain, jab tak 0 ki ginti print nahi hoti.

[[visual:queens-dry-run]]

### Time complexity kya hai?

Pruned tree ki calls gino: size 4 ke liye 17, size 8 ke liye 2057, size 10 ke liye 35539. Har call `n` columns ka loop chalati hai, har ek par teen lookups, to kaam calls ki ginti ka lagbhag `n` guna hai: size 10 ke liye lagbhag 355000 steps, aur aise das sizes Python me bhi ek second se kaafi kam rehte hain. Pruned tree ke size ka koi seedha formula nahi; ye `n!` se kahin dheere badhta hai par phir bhi exponentially. To Time complexity har size ke liye `O(T · n)` hai, jahan `T` pruned tree ki calls ki ginti hai. Khud gintiyon ka koi jaana-maana seedha formula nahi, isiliye hum search karte hain.

### Space complexity kya hai?

`n` aur `2n − 1` booleans ke teen arrays, column list, aur stack par zyada se zyada `n + 1 = 11` frames: `O(n)`. Save hua pehla board `n` aur numbers hai.

### Dilchasp observations

- Sizes 1 se 10 ki gintiyan `1, 0, 0, 2, 10, 4, 40, 92, 352, 724` hain. Size 6 ke boards size 5 se kam hain: koi seedha pattern nahi.
- Har board ka ek **mirror** board hai, columns ulte padh kar (`c` ban jaata hai `n − 1 − c`). Size 4 ke liye `2 4 1 3` aur `3 1 4 2` mirrors hain. To `n > 1` ke liye ginti hamesha even hai.
- Size 5 ka pehla board column 1 se shuru hota hai (`1 3 5 2 4`), par sizes 4 aur 6 ka pehla board column 2 se.
- Dono diagonal arrays me `2n − 1` jagah hain, aur `n × n` board me har tarah ke `2n − 1` diagonals hain, to ek bhi jagah barbaad nahi.

### Aam galtiyan

- `r − c` (ya `r + c`) array bhool jaana: attack wale boards gine jaate hain.
- Index ke liye `abs(r − c)`: do diagonals ek mark share karte hain aur boards kho jaate hain.
- Bina shift ke `r − c`: Java me crash, C++ me undefined behaviour, aur Python me list ke aakhir se chupchaap padhna.
- `n < 4` ko "koi jawab nahi" hard-code karna: `n = 1` ke liye galat.
- Har leaf par save hua board overwrite karna: aakhri board print hota hai, pehla nahi.
- Columns 0 se print karna: output columns 1 se `n` use karta hai.
- Chhote board ke size ke arrays bade board ke liye dobara use karna.

### Hamare tests kaunse edge cases check karte hain

Size 1 akela aur lagatar teen baar; sizes 2 aur 3 (`none`); size 4, jiska pehla board column 1 se shuru nahi hota; size 5, jiska hota hai; sizes 6 aur 5 saath; size 8; size 9 ke baad size 2; ek file me 1 se 10 tak saare sizes; aur size 10 ke das boards, sabse zyada kaam.

### Interview follow-ups

- "Ise bitmasks se karo." Teen arrays ki jagah teen integers rakho: attack wale columns, aur do diagonals jo har row me ek jagah khiskte hain. Ek row ke surakshit columns ek `~(cols | left | right)` door hain, aur sabse neeche ka set bit agla column deta hai. Lesson ye version dikhata hai; ye `n = 14` aaram se sambhalta hai.
- "Kuch cells blocked hain aur unme queen nahi aa sakti." Rakhne se pehle ek aur check jodo. Ye is chapter ki samasya `queens-with-blocked-cells` hai.
- "Har board print karo." "Pehli leaf save karo" ko "har leaf print karo" se badlo. Size 10 ke liye ye sirf 724 lines hain.
- "Mirror se kaam aadha karo." Row 0 me columns ka sirf left aadha try karo aur ginti double karo, `n` odd ho to beech ke column ka dhyan rakh kar.
- "Kya har size ka board hai?" Har `n ≥ 4` ke liye haan, aur ek seedha construction bhi hai. Par wo ek board deta hai, pehla nahi, aur ginti bhi nahi.

**Seekh: teen mark arrays "kya ye queen attack me hai?" ko teen lookups bana dete hain, aur har row par wahi check gyarah arab calls ko paintees hazaar tak sikod deta hai; shift `r − c + n − 1` wo chhoti baat hai jo ise sahi rakhti hai.**
