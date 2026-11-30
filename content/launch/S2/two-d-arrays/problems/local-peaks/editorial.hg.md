## Samasya

**Hume heights ka ek map milta hai, ek grid jisme `n` rows aur `m` columns hain. Hume function `countPeaks(g)` me wo cells ginne hain jo apne har neighbour se strictly oonche hain.**

```text
Input                Output
3 4                  3
-2 -5 4 4
-7 -9 1 0
-3 -8 2 6
```

Corners `-2`, `-3` aur `6` apne saare neighbours se bade hain. Height `4` wale do cells ek doosre ko chhoote hain, isliye unme se koi bhi peak nahi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur `m` milte hain, phir `m` heights wali `n` lines. Line `r` map ki row `r` hai.
- Ek cell ke **neighbours** wo cells hain jo theek uske **upar, neeche, left aur right** hain. Sirf 4, aas-paas ke kone wale kabhi nahi.
- **Map ke bahar ka neighbour hota hi nahi**. Wo 0 nahi hai, wo kuch bhi nahi hai: hum use dekhte hi nahi.
- Peak har neighbour se **strictly bada** hota hai. Agar ek neighbour ki height barabar hai, to cell peak nahi hai.
- Hum **ek number lautate hain**, ginti. Harness use print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countPeaks(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    int peaks = 0;
    // for every cell: check its neighbours inside the map
    return peaks;
}
```

Loops ke andar kya hoga, abhi nahi pata. Par ye pata hai ki andar kya jaata hai (grid), bahar kya aata hai (ek ginti), aur ginti 0 se shuru hoti hai.

### Map ke baare me sawaal

- Kya map khaali ho sakta hai? **Nahi**. Kam se kam 1 cell hota hai.
- Kitna bada ho sakta hai? **500 rows, 500 columns tak, aur zyada se zyada 10^5 cells.**
- Kya map ek hi row ya ek hi column ka ho sakta hai? **Haan**. Tab har cell ke zyada se zyada 2 neighbours hote hain.

### Heights ke baare me sawaal

- Kya height negative ho sakti hai? **Haan**. Jheel se neeche wali jagah ki height negative hai.
- Kya height 0 ho sakti hai? **Haan**. Jheel ke level wali jagah.
- Kya do neighbours ki height barabar ho sakti hai? **Haan**. Aur tab dono me se koi peak nahi.

> **Note:** "Kya value negative ho sakti hai?" ye tay karta hai ki gayab neighbour ke saath kya karein. Agar har height positive hoti, to bahar ko 0 maan lena kismat se chal jaata. Negative heights ke saath ye toot jaata hai.

### Output ke baare me sawaal

- Ek number. Ye 0 ho sakta hai (sapaat map) aur lagbhag aadhe cells jitna bada bhi (chessboard jaisa pattern).

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
3 4
-2 -5 4 4
-7 -9 1 0
-3 -8 2 6    ->  3
```

**Kyun ye example?** Isme kinare par negative peaks hain, do oonche cells ka tie hai, aur ek corner me peak hai. Is samasya ka lagbhag har jaal isme hai.

```text
1 1
7            ->  1
```

**Kyun ye example?** Ek cell ka koi neighbour hi nahi. "Har neighbour se bada" tab sach hai jab koi neighbour ho hi na, isliye ye peak hai.

```text
2 3
5 5 5
5 5 5        ->  0
```

**Kyun ye example?** Ek sapaat map. Har cell apne neighbours ke barabar hai, isliye jawab 0 hai. `>=` wali jaanch saare 6 cells gin legi.

Haath se chalane ke liye hum pehla example lenge. Ye itna chhota hai ki dimaag me rahe, aur isme teeno tarah ke cells hain: ek peak, ek cell jise oonche neighbour ne haraya, aur ek cell jise tie ne haraya.

Kuch observations:

- `(r, c)` ke 4 neighbours `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` aur `(r, c + 1)` hain.
- Neighbour `(nr, nc)` map ke andar tabhi hai jab `0 <= nr < n` aur `0 <= nc < m` ho.
- Cell ko reject karne ke liye ek barabar-ya-ooncha neighbour kaafi hai. Wo milte hi hum jaanch rok sakte hain.

### Brute force

Sabse seedha idea: har cell ke liye map ke **har** cell par chalo aur sirf wo rakho jo theek ek kadam door hain. Do cells ek kadam door hain jab `abs(r - r2) + abs(c - c2) == 1` ho.

```python
for r in range(n):
    for c in range(m):
        ok = True
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] >= g[r][c]:
                    ok = False
        if ok:
            peaks += 1
```

Ye sahi hai, aur ye kabhi map ke bahar nahi padhta, kyunki ye sirf asli cells par jaata hai. Par `n · m` me se har cell phir se saare `n · m` cells chalta hai. 10^5 cells par ye 10^10 kadam hain. Bahut dheema.

### Optimal

Hume pehle se pata hai ki neighbours kahan hain, to hum seedhe unpar jaate hain. Ye lesson ka **dr/dc pattern** hai: do chhote arrays me 4 dishayein hoti hain.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def count_peaks(g):
    n = len(g)
    m = len(g[0])
    peaks = 0
    for r in range(n):
        for c in range(m):
            is_peak = True
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                if g[nr][nc] >= g[r][c]:
                    is_peak = False
                    break
            if is_peak:
                peaks += 1
    return peaks
```

Chalo pehle example par haath se chalate hain, cell `(0, 0)` se shuru karke:

- `(0, 0)`, height `-2`. Upar `(-1, 0)`: bahar, skip. Neeche `(1, 0)`: `-7 < -2`. Left `(0, -1)`: bahar, skip. Right `(0, 1)`: `-5 < -2`. Peak, `peaks = 1`.
- `(0, 1)`, height `-5`. Upar bahar hai. Neeche `(1, 1)`: `-9`, theek. Left `(0, 0)`: `-2 >= -5`. Peak nahi, ruko.
- `(0, 2)`, height `4`. Neeche `1` hai, left `-5` hai, right `(0, 3)` `4` hai, aur `4 >= 4`. Peak nahi.
- `(0, 3)`, height `4`. Neeche `0` hai, left `(0, 2)` `4` hai. Peak nahi.
- Row 1: har cell ke upar ek ooncha cell hai. Koi peak nahi.
- `(2, 0)`, height `-3`. Upar `-7` hai, right `-8` hai. Neeche aur left bahar hain. Peak, `peaks = 2`.
- `(2, 1)` apne left wale `-3` se haarta hai, aur `(2, 2)` apne right wale `6` se.
- `(2, 3)`, height `6`. Upar `0` hai, left `2` hai. Peak, `peaks = 3`.

Jawab `3` hai, jo milta hai.

Ek galat raasta dekhne laayak hai: ye kehna lubhata hai ki "map ke bahar height 0 hai" aur skip karne ki jagah 0 se tulna karna. Hamare example me corner `-2` ko tab height `0` ka nakli neighbour milta hai, aur `0 >= -2`, to wo reject ho jaata hai. Yahi `-3` ke saath hota hai. Jawab `1` ban jaata hai. **Seekh: gayab neighbour ko skip karo, use kabhi gadhi hui value mat do. Gadhi hui value data ke baare me ek chhupi maan-yata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya bounds check chaaron taraf jaanchta hai: `nr < 0`, `nr >= n`, `nc < 0`, `nc >= m`? Haan.
- Kya rows ke liye `n` aur columns ke liye `m` use hota hai? Haan.
- Kya tulna `>=` hai, taaki tie cell ko reject kare? Haan.
- Kya har naye cell ke liye `is_peak` phir se true hota hai? Haan, cell ki shuruaat me.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko cell-cell karke dekhte hain: kaunsa neighbour cell ko reject karta hai, aur `peaks` kab badhta hai.

[[visual:local-peaks-dry-run]]

### Time complexity kya hai?

Har cell zyada se zyada 4 neighbours dekhta hai, isliye Time complexity `O(n · m)` hai. Map padhna bhi `O(n · m)` hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables aur do chhote direction arrays. Map khud input hai.

### Dilchasp observations

- Bounds check hi kinare ke cells ko khaas banata hai. Iske saath corner ke bas 2 neighbours hote hain aur baaki code ko fark nahi padta.
- Yahan `break` safe hai kyunki ek bura neighbour kaafi hai. Ye jawab nahi badalta, sirf kaam bachata hai.
- Bagal ke do cells kabhi dono peak nahi ho sakte: unme se ek doosre jitna ooncha to hoga hi.

### Aam galtiyan

- Gayab neighbour ko height 0 dena. Jaise hi kinare ka koi peak 0 ya negative ho, ye fail hota hai.
- Reject check me `>=` ki jagah `>` likhna. Tab jo cell kisi neighbour ke barabar hai, wo bhi gina jaata hai.
- Sirf `nr >= 0` aur `nc >= 0` jaanchna aur right aur neeche ke kinare bhool jaana. Java me ye `ArrayIndexOutOfBoundsException` deta hai; C++ chupchap kachra padhta hai.

### Hamare tests kaunse edge cases jaanchte hain

1 × 1 map, ek row, ek column, sapaat map, do sabse oonche cells ka tie, kinaron par negative aur zero peaks, bahut saare peaks wala chessboard, aur 10^5 cells wale maps.

### Interview follow-ups

- "Ab sabse neeche wale points gino." Tulna ulat do: cell gaddha hai jab har neighbour strictly ooncha ho.
- "Kono wale milakar saare 8 neighbours lo." `dr` aur `dc` me 4 tirchhi chaalein jodo aur `k` ko 7 tak chalao.

**Reflection se nayi seekh purane idea se judti hai: 4-neighbour loop wahi bounds check hai jo hum array index ke liye karte hain, bas ek saath do dishaon me.**
