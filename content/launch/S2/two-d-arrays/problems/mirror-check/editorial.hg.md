## Samasya

**Hume dooriyon ka ek `n × n` grid milta hai. Agar har `i` aur `j` ke liye `g[i][j] == g[j][i]` ho (grid apne transpose ke barabar ho), to `YES` print karo, warna `NO`.**

```text
Input          Output
3              NO
0 5 8
5 0 6
8 4 0
```

Row 0 aur column 0 milte hain: `g[0][1] = g[1][0] = 5` aur `g[0][2] = g[2][0] = 8`. Par `g[1][2] = 6` hai aur `g[2][1] = 4`. Ek alag pair kaafi hai, isliye jawab `NO` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Mirror" ke kai matlab ho sakte hain: left-right, upar-neeche, ya diagonal ke aar-paar. Kaunsa wala, ye yahan pehla sawaal hai, aur statement iska jawab ek formula se deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Grid **square** hai: `n` rows aur `n` columns.
- Niyam hai **`g[i][j] == g[j][i]`**. Row aur column ke number aapas me badal jaate hain. Ye **main diagonal** ke aar-paar ka mirror hai, wo line jo upar-baayein kone se neeche-daayein kone tak jaati hai.
- Ye **har pair** ke liye sach hona chahiye. Ek toota pair jawab ko `NO` bana deta hai.
- Output ek shabd hai: `YES` ya `NO`, capital letters me.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isSymmetric(const vector<vector<int>>& g) {
    // true if g[i][j] == g[j][i] for every i, j
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek square grid) aur bahar kya aata hai (true ya false).

### Grid ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab koi pair nahi hota, aur jawab `YES` hai.
- `n` kitna bada ho sakta hai? **300 tak**, yaani 90000 cells.
- Kya doori 0 ho sakti hai? **Haan**. Diagonal aksar 0 hota hai, par kuch bhi ho sakta hai.
- Kya values dohra sakti hain? **Haan**. Ek hi number se bhara grid `YES` hai.

### Output ke baare me sawaal

- Kya jawab hamesha hota hai? **Haan**: `YES` ya `NO`.
- Kya diagonal ke cells maayne rakhte hain? **Nahi**. `g[i][i] == g[i][i]` hamesha sach hai.

> **Note:** Ek asli pair ke liye niyam likhna bahut madad karta hai. `i = 1, j = 2` ke liye: row 1, column 2 ko row 2, column 1 se milao. Do alag cells, diagonal ke ulti taraf.

Ab hume input aur output samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0 12 7 30
12 0 9 18
7 9 0 25
30 18 25 0     ->  YES
```

**Kyun ye example?** Ye asli jaisa chart hai jisme har pair milta hai. Isse hum gin sakte hain ki sach me kitne pairs jaanchne hain: 4 towns ke liye 6.

```text
0 5 8
5 0 6
8 4 0          ->  NO
```

**Kyun ye example?** Row 0 aur column 0 milte hain, to sirf pehli row ka aalsi check `YES` bolega. Toot neeche hai, `(1, 2)` par.

```text
1 2 1
3 4 3
5 6 5          ->  NO
```

**Kyun ye example?** Har row daayein se bhi waisi hi padhi jaati hai. Ye left-right mirror hai, aur ye galat mirror jaanchne wale code ko dhokha deta hai. Par `g[0][1] = 2` aur `g[1][0] = 3`, isliye jawab `NO` hai.

Haath se chalane ke liye hum pehla example lenge, kyunki usme har pair jaancha jaata hai aur kuch bhi jaldi nahi rukta.

Kuch observations:

- Cell `(i, j)` aur cell `(j, i)` ek **pair** banate hain. `(1, 2)` jaanchne se `(2, 1)` bhi jaanch liya.
- Diagonal ka cell, `(i, i)`, apna partner khud hai. Ye niyam kabhi nahi todta.
- To hume sirf **diagonal ke upar** ke cells chahiye: `j > i`. Ye `n · (n - 1) / 2` hain.
- `NO` bolne ke liye ek mismatch kaafi hai, isliye hum **jaldi ruk** sakte hain.

### Brute force

Sabse seedha idea "apne transpose ke barabar" shabdon ko follow karta hai. Transpose `t` ko ek naye grid ki tarah banao, `t[j][i] = g[i][j]` ke saath. Phir `t` aur `g` ko cell-dar-cell milao.

```python
t = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(n):
        t[j][i] = g[i][j]
same = True
for i in range(n):
    for j in range(n):
        if t[i][j] != g[i][j]:
            same = False
```

Ye sahi hai, aur `n = 300` ke liye kaafi tez hai. Par ye ek poora doosra grid banata hai, aur har pair ko do baar milata hai: ek baar `(1, 2)` ki tarah aur phir `(2, 1)` ki tarah. Ye diagonal ke har cell ko bhi milata hai, jo kabhi fail nahi ho sakta.

### Optimal

Hume copy ki zaroorat nahi. `t[i][j]` bas `g[j][i]` hai, to hum use seedha `g` se padh sakte hain. Aur pehle observation se hume sirf `j > i` chahiye:

```python
def is_symmetric(g):
    n = len(g)
    for i in range(n):
        for j in range(i + 1, n):
            a = g[i][j]
            b = g[j][i]
            if a != b:
                return False
    return True
```

Chalo 4 towns wale chart par haath se chalate hain, `i = 0` se shuru karke:

- `i = 0`: `j = 1`: `12` aur `12`, same. `j = 2`: `7` aur `7`, same. `j = 3`: `30` aur `30`, same.
- `i = 1`: `j = 2`: `9` aur `9`. `j = 3`: `18` aur `18`.
- `i = 2`: `j = 3`: `25` aur `25`.
- `i = 3`: `j` 4 se shuru hota, isliye andar ka loop nahi chalta.

Chhah pairs, sab barabar, to hum true lautate hain aur `YES` print karte hain. 3 towns wale example par pair `(1, 2)` se `6` aur `4` milte hain, aur hum turant false lautate hain.

Ek galat raasta jo dekhna chahiye: "mirror" shabd se bahut log aisi row sochte hain jo dono sire se ek jaisi padhi jaaye, aur `g[i][j] == g[i][n - 1 - j]` likh dete hain. `1 2 1 / 3 4 3 / 5 6 5` par ye check `YES` bolta hai, par sahi jawab `NO` hai. Aur sahi 4 towns wale chart par ye `NO` bolta hai, kyunki `0 12 7 30` daayein se waisa nahi padha jaata. **Seekh: "mirror" jaise tasveer wale shabd ko pehle formula me badlo, aur formula ko ek pair par test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `j`, `i + 1` se shuru hota hai, taaki har pair ek baar dikhe aur diagonal chhoot jaaye? Haan.
- Kya hum `g[i][j]` ko `g[j][i]` se milate hain, row aur column badalkar? Haan.
- Kya hum pehle mismatch par false lautate hain, aur true sirf dono loops khatam hone ke baad? Haan.
- Kya `n = 1` sambhala gaya? Haan: andar ka loop kabhi nahi chalta aur hum true lautate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: diagonal ke upar ka har pair aur uske neeche ka partner.

[[visual:mirror-check-dry-run]]

### Time complexity kya hai?

Hum zyada se zyada `n · (n - 1) / 2` pairs jaanchte hain, to Time complexity `O(n^2)` hai. Grid padhna bhi `O(n^2)` hai, isliye isse behtar nahi ho sakta.

### Space complexity kya hai?

`O(1)` extra. Brute force ko copy ke liye `O(n^2)` extra chahiye tha.

### Dilchasp observations

- `i` aur `j` ko badalna hi transpose ka poora idea hai. Yahan hum use kabhi banate nahi; bas `g[j][i]` padhte hain.
- Sirf diagonal ke upar dekhne se kaam aadha ho jaata hai aur diagonal ke bekaar checks hat jaate hain.
- "Har pair ke liye" wale sawaal me jaldi lautna surakshit hai: ek ulta udaharan baat tay kar deta hai.

### Aam galtiyan

- Sirf row 0 ko column 0 se milana.
- `g[j][i]` ki jagah left-right mirror `g[i][n - 1 - j]` lagana.
- `j` ko `i + 1` ki jagah `i` se chalana. Phir bhi chalta hai, par diagonal bhi jaanchta hai.
- Pehle milte hue pair ke baad loop ke andar hi true lauta dena.

### Edge cases jo hamare tests jaanchte hain

Ek town, do towns, sirf bilkul aakhri jagah par toota pair, row 0 ke neeche toot, daayein se ek jaisi padhi jaane wali rows, ek hi number se bhara grid, alag diagonal values, saare zeros, sabse badi values, aur 300 × 300 chart.

### Interview follow-ups

- "Jaancho ki grid left-right mirror hai ya nahi." `j < n / 2` ke liye `g[i][j]` ko `g[i][n - 1 - j]` se milao.
- "Upar ke aadhe hisse ko neeche copy karke grid ko symmetric banao." Har `j > i` ke liye `g[j][i] = g[i][j]` set karo.
- "Doosra diagonal jaancho, upar-daayein se neeche-baayein tak." `(i, j)` ka partner `(n - 1 - j, n - 1 - i)` hai.

**Reflection se seekh purane idea se judti hai: diagonal ke aar-paar mirror jaanchna lesson wala transpose hi hai, bas copy karne ki jagah ek-ek pair padha gaya.**
