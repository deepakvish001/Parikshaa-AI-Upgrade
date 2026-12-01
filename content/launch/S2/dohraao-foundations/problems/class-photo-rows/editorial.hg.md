## Samasya

**`n` students ek tay kram me khade hain aur `k` ki rows me kaate jaate hain; aakhri row chhoti ho sakti hai. Har row ki sabse lambi height print karni hai, rows ke kram me.**

```text
Input                          Output
7 3                            162 171 155
150 162 158 149 171 140 155
```

Row 1 `150 162 158` hai, row 2 `149 171 140` hai, aur row 3 me sirf `155` hai. Unki sabse lambi heights `162`, `171` aur `155` hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ka pehla kadam hai samasya ko apne shabdon me kehna: list ko `k` ke blocks me kaato, aur har block ka maximum lo.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` heights ki **ek line** aur row ka size `k` milta hai.
- Rows **kram me** banti hain: positions `0..k-1`, phir `k..2k-1`, aur aage. Koi sort ya hilaaya nahi jaata.
- **Aakhri row chhoti ho sakti hai**. Wo phir bhi row hai, aur wo bhi print hoti hai.
- Har row ke liye hum **ek number** print karte hain: uski sabse badi height.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read n and k, read the n heights
    // for each row start = 0, k, 2k, ... while start < n
    //     best = the first height of the row
    //     look at the rest of the row, up to k students or the end of the line
    //     add best to the answer
    // print the answers with single spaces
    return 0;
}
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan**. Tab har student ek row hai, aur hum poori line print karte hain.
- Kya `k`, `n` ke barabar ho sakta hai? **Haan**. Tab ek row hai, aur hum sabme sabse lamba print karte hain.
- Kya heights dohra sakti hain? **Haan**. Tie ke liye kuch khaas nahi chahiye: hum height print karte hain, naam nahi.
- Kitne students? **10^5 tak**.

### Output ke baare me sawaal

- Kitne numbers print karne hain? Rows ki ginti, jo `n / k` ko **upar** round karke milti hai: `(n + k - 1) / k`.
- Ek line, numbers ke beech single spaces.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 7, k = 3: 150 162 158 | 149 171 140 | 155   ->  162 171 155
```

**Kyun ye example?** Aakhri row me ek student hai, to ye chhoti row jaanchta hai. Isme sabse lamba student beech wali row me bhi hai.

```text
n = 5, k = 2: 120 135 | 140 128 | 133   ->  135 140 133
```

**Kyun ye example?** Row 1 me sabse lamba row ka **aakhri** student hai. Row 3 me height `133` pehle wale `140` se chhoti hai, to purani row se laaya gaya maximum galat hoga.

```text
n = 4, k = 4: 101 99 180 150   ->  180
```

**Kyun ye example?** Sirf ek row. Jawab list ka seedha maximum hai.

Kuch observations:

- Row `r` (0 se) index `r · k` par shuru hoti hai. To rows ke shuru `0, k, 2k, ...` hain: **k ke step** wala loop.
- Row `min(start + k, n)` par khatam hoti hai. Yahi `min` aakhri chhoti row ko safe banata hai.
- Ek row ke andar ye traversal chapter ka "array ke ek hisse ka max" pattern hai. Max ko har row me **dobara shuru** hona chahiye.

### Brute force

Har row number `r` ke liye **poori line** par chalo aur wo students jamaa karo jinki position ko `k` se bhaag dene par `r` aaye:

```python
for r in range(rows):
    members = []
    for i in range(n):
        if i // k == r:
            members.append(heights[i])
    answer.append(str(max(members)))
```

Ye sahi hai, aur `i // k` student ki row nikaalne ka saaf tareeka hai. Par ye har row ke liye saare `n` students par chalta hai: `k = 1` par `n` rows hain, to kharcha `n^2 = 10^10` kadam hai.

### Optimal

Har row par sirf ek baar chalo. `start` ke liye `0, k, 2k, ...`: `best = heights[start]` rakho, phir `j` ke liye `start + 1` se `min(start + k, n) - 1` tak, agar `heights[j] > best`, to `best = heights[j]`. Har student theek ek baar dekha jaata hai.

Chalo pehle example par haath se chalate hain, index 0 se shuru karke:

- Start 0 wali row: `best = 150`. Index 1: `162 > 150`, to `best = 162`. Index 2: `158` bada nahi. Row ka jawab `162`.
- Start 3 wali row: `best = 149`. Index 4: `171`, to `best = 171`. Index 5: `140`, nahi. Row ka jawab `171`.
- Start 6 wali row: `best = 155`. Row `min(9, 7) = 7` par khatam hoti hai, to aur kuch nahi. Row ka jawab `155`.

Ek galat mod jo dekhne layak hai: rows ko integer division se `n / k` ginna. `n = 7, k = 3` par ye `2` hai, aur student `155` photo se gayab ho jaata hai. **Seekh: "kitne groups" upar round hua division hai, aur aakhri group ko array ke andar rehne ke liye `min` chahiye.**

Doosra galat mod: saari rows se pehle ek baar `best = 0` likhna. Tab doosre example ki row 3 phir se `140` print karti hai. **Seekh: chalta maximum ek group ka hota hai; har group ke liye use naya shuru karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya bahar wala loop `k` ke step se chalta hai aur `start >= n` par rukta hai? Haan.
- Kya andar wala loop `min(start + k, n)` par rukta hai, `start + k - 1` par nahi? Haan.
- Kya `best` row ke apne pehle student se, bahar wale loop ke andar set hota hai? Haan.
- Kya jawab ek line me single spaces ke saath print hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har row ka shuru, har lamba student, aur har row ka jawab.

[[visual:class-photo-rows-dry-run]]

### Time complexity kya hai?

Har student apni row ke andar ek baar milaya jaata hai, isliye Time complexity `O(n)` hai, `k` chahe jo ho.

### Space complexity kya hai?

Heights ke liye `O(n)` aur jawabon ke liye `O(n / k)`.

### Dilchasp observations

- `k` ke step wala loop aur `min(start + k, n)`, list ko blocks me kaatne ka standard tareeka hai.
- `i // k` position ka block batata hai, aur `i % k` block ke andar ki jagah.
- Jawabon ki ginti `(n + k - 1) / k` bina floating point ke "upar round" wala division hai.

### Aam galtiyan

- `n / k` se aakhri chhoti row chhod dena.
- Andar wale loop ko ek student pehle rok dena.
- Har row ke liye maximum reset na karna.
- `min` na ho to aakhri row me array ke ant se aage padhna.

### Hamare tests kin edge cases ko jaanchte hain

`k = 1`, `k = n`, ek student wali aakhri row, har row me sabse lamba aakhir me, sirf ghatti heights, sabki ek jaisi height, sirf 90 aur 200, aur 10^5 students.

### Interview follow-ups

- "Har row ka sabse chhota student bhi print karo." Usi loop me ek doosri chalti value rakho.
- "Rows ek 2D grid ke columns hain." Tab row `r` aur column `c` index `r · k + c` par aate hain: wahi idea, doosri taraf se padha.

**Reflection naye idea ko purane se jodta hai: list ko blocks me kaatna 2D grid wala idea hai, jahan index `i` row `i // k` me rehta hai, aur har block max pattern ko shuru se chalata hai.**
