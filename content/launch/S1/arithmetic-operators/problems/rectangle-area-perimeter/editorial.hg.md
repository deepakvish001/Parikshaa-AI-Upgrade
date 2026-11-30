## Samasya

**Khet ka ek rectangular tukda `l` metre lamba aur `w` metre chauda hai (har ek 1 se 10^4 tak). Uska area (beej ke liye) aur perimeter (baad ke taar ke liye) ek line par chhapo.**

```text
Input:  8 5
Output: 40 26
```

Dono formulas aap school maths se jaante ho. Yahan seekh ye hai ki unhe code me kaise likhein taaki computer steps usi order me kare jo aapka matlab hai.

## Samasya samjho

Pehle, 2 jawabon ka matlab kya hai, aur wo kitne bade ho sakte hain?

**Input.** 2 poore numbers, `l` aur `w`, aapke liye pehle se padhe hue. Dono kam se kam 1 hain, isliye tukda kabhi khaali nahi.

**Area.** 1-metre ke squares ki ginti jo tukde ko dhakte hain. `w` rows me se har row me `l` squares hain, isliye area `l` guna `w` hai. Sabse bada 10000 × 10000 = 100000000 hai. Ye 10^8 hai, `int` ki limit 2147483647 se neeche, isliye `int` kaafi hai.

**Perimeter.** Taar ki wo lambai jo tukde ke ek baar chaaron taraf jaati hai. 4 sides hain: 2 lambai `l` ki aur 2 lambai `w` ki. Sabse bada 4 × 10000 = 40000 hai.

**Output.** Ek space ke saath 2 numbers: pehle area, doosra perimeter.

> **Note:** Area square metre me hai aur perimeter metre me. Ye alag cheezein naapte hain, isliye lagbhag kabhi barabar nahi hote. Kaunsa kya hai ye ulat dena, ya inhe galat order me chhapna, ek aam Wrong Answer hai.

**Process.** 2 formulas. Pehle me ek operator hai. Doosre me 2 operators hain, aur wahin se order maayne rakhne lagta hai.

## Hal tak pahuncho

Chalo kaagaz par kuch tukde nikalte hain.

**Udaharan 1:** `8 5` → `40 26`

Kyun ye example? Ye pehla sample hai. 8 × 5 = 40. Chaaron taraf chalkar: 8 + 5 + 8 + 5 = 26.

**Udaharan 2:** `7 7` → `49 28`

Kyun ye example? Ye doosra sample hai, ek square. 4 sides barabar hain, isliye perimeter 4 × 7 = 28 hai. Hamara formula bhi yahi dena chahiye.

**Udaharan 3:** `10000 1` → `10000 20002`

Kyun ye example? Ek lambi patli patti. Area perimeter ke saamne chhota hai. Ye sabse badi lambai bhi use karta hai.

**Udaharan 4:** `5 3` → `15 16`

Kyun ye example? Ye missing-bracket wali galti pakadta hai. `2 * 5 + 3` 13 deta hai, jo 3 metre taar kam hai.

**Observations.**

- `l + w + l + w` aur `2 * (l + w)` hamesha ek hi number dete hain. Doosra chhota hai.
- `l` aur `w` ko badalne se koi jawab nahi badalta. Ghumaaya hua tukda wahi tukda hai.
- Area perimeter se bahut tez badhta hai. Isiliye type ke liye hum sabse bada area jaanchte hain, perimeter nahi.

### Brute force

Rassi wale kisan ki tarah gino. Tukde ko row by row bichhao: `w` rows me se har ek me `l` squares hain. Phir kinare par chalo aur 1-metre ke taar ke tukde gino.

```text
area ← 0
REPEAT w times: area ← area + l
fence ← 0
REPEAT 2 times:
    REPEAT l times: fence ← fence + 1
    REPEAT w times: fence ← fence + 1
PRINT area, fence
```

Ye sahi hai, aur dikhata hai ki formulas kahan se aate hain. Par isme loops chahiye, aur ye 30000 tak steps karta hai us kaam ke liye jo 2 operators ek saath kar sakte hain.

### Optimal

```text
READ l, w
area      ← l * w
perimeter ← 2 * (l + w)
PRINT area, " ", perimeter
```

**Galat mod.** `perimeter = 2 * l + w`. Ye "2 guna lambai plus chaudai" jaisa dikhta hai, jaise hum aksar bolkar kehte hain. Par computer precedence follow karta hai: `*`, `+` se pehle chalta hai. To ye `(2 * l) + w` nikalta hai. `8 5` ke liye ye 16 + 5 = 21 hai, 26 nahi. Ek chaudai gayab hai. Judge Wrong Answer kehta hai.

> **Note:** Precedence: pehle brackets, phir `*`, `/`, `%`, phir `+`, `-`. Jab aap jod pehle chahte ho, to brackets likhne padenge: `2 * (l + w)`. Agar pakka na ho, to bhi brackets lagao. Inki koi keemat nahi.

**Ek aur galat mod.** `perimeter = l + w`. Ye sirf 2 sides ginta hai, jo ek kone se dikhti hain. Ye bilkul aadhi baad hai. `8 5` ke liye ye 13 chhaapta hai.

**Teesra galat mod.** Dono sahi nikalna par `perimeter area` chhapna. `8 5` ka output `26 40` ban jaata hai. Submit se pehle output format ek baar aur padho.

## Code likho

Kaam 2 lines aur ek print ka hai. Submit se pehle check karo:

- Kya area `l * w` hai?
- Kya perimeter `2 * (l + w)`, brackets ke saath, ya `l + w + l + w` hai?
- Kya main pehle area aur doosra perimeter chhaapta hoon?
- Kya beech me bilkul ek space hai?
- Kya maine `1 1`, `5 3` aur `10000 10000` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `8 5` par dry-run karte hain.

[[visual:farm-patch-dry-run]]

| Step | l | w | area | perimeter | printed |
|---|---|---|---|---|---|
| read | 8 | 5 | – | – | – |
| area | 8 | 5 | 40 | – | – |
| perimeter | 8 | 5 | 40 | 26 | – |
| print | 8 | 5 | 40 | 26 | `40 26` |

Perimeter ko doosre tareeke se jaancho: chaaron taraf chalo, 8 + 5 + 8 + 5 = 26. Milta hai. Ab mann me galat formula ke saath `5 3` try karo: 2 × 5 + 3 = 13. Sahi jawab 16 hai. 2 numbers ko saath saath dekhne se missing bracket aasaani se dikh jaata hai.

**Time complexity (samay) kya hai?** O(1). Ek guna, ek jod, ek aur guna aur ek print. Brute force O(l + w) hai, kyunki uske loops rows aur sides ke saath chalte hain.

**Space complexity kya hai?** O(1): 4 boxes, `l`, `w`, `area` aur `perimeter`.

**Dilchasp observations.**

- Ek fixed perimeter ke liye square ka area sabse bada hota hai. 7 × 7 tukde (area 49) ko 28 metre taar chahiye, aur 10 × 4 tukde ko bhi, jiska area sirf 40 hai.
- `2 * l + 2 * w` bhi sahi hai, kyunki har `*`, `+` se pehle hota hai. Yahan precedence aapke kaam aata hai.
- Agar sides 10^5 tak ja saktin, to area 10^10 tak jaata aur use `long long` / `long` chahiye hota. Hamesha sabse bada jawab jaancho.

**Aam galtiyan.**

- Brackets ke bina `2 * l + w`.
- `l + w`, sirf aadhi baad.
- Area se pehle perimeter chhapna.
- Typing ki chook se `l * l` ya `w * w` use karna.

> **Note:** Jab formula me `+` aur `*` dono hon, to use ek baar waise padho jaise computer padhta hai: pehle guna, phir jod. Agar aapka matlab wo nahi tha, to brackets chahiye.

**Related problems.** `equal-share-and-left` 2 inputs par `/` aur `%` use karta hai. `celsius-to-fahrenheit-int` ek aur formula hai jahan `*`, `/` aur `+` ka order jawab tay karta hai.

**Interview follow-up.** Agar Gurpreet kinare par har metre par ek khamba lagaye, to kitne khambe chahiye? Taar ke har metre par bilkul ek khamba, to jawab perimeter hai, `8 5` ke liye 26. Aur baad ke 3 round ke liye kitna taar? `3 * 2 * (l + w)`, aur brackets ab bhi maayne rakhte hain.

**Area `l * w` hai, perimeter `2 * (l + w)` hai, aur brackets optional nahi: `*` hamesha `+` se pehle chalta hai.**
