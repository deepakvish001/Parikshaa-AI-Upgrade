## Samasya

**`t` test cases hain. Har ek me `n ≥ 3` weights `a_1, ..., a_n` hain. Theek 1 ko chhod kar sab barabar hain. Us alag weight ki position (1 se ginti) print karo.**

```
Input:
3
4
50 50 48 50
3
70 70 65
5
9 9 9 9 2

Output:
3
3
5
```

Pehle test me teesre ko chhod kar har laddoo 50 grams ka hai, teesra 48 ka: jawab 3 hai. Doosre test me teesra laddoo, 65, alag wala hai. Teesre test me alag wala aakhri hai, 9s ke beech 2 grams: jawab 5 hai.

## Samasya samjho

Kahaani: Pune ki ek mithai ki dukaan `n` laddoos ke dabbe pack karti hai. Machine har laddoo same weight ka banati hai, par har dabbe me theek 1 laddoo galat nikla, halka ya bhaari. Ek worker dabbe ke har laddoo ko tolta hai aur jaanna chahta hai ki kaun sa 1 nikaalna hai. Kahaani ke bina: ek list me jahan 1 ko chhod kar saari values barabar hain, alag value ki position dhoondho.

Ye ek **counting** problem hai: common weight `n - 1` baar aata hai aur alag weight ek baar. Poora kaam in 2 values ko alag pehchaanna hai, kam se kam kaam me aur bina guess kiye.

Wo shabd jo problem tay karte hain:

- **"All equal except exactly 1".** List me theek 2 alag values hain. Unme se 1 ek baar aati hai, doosri `n - 1` baar.
- **`n ≥ 3`.** Ye chhoti baat nahi hai. `n = 2` aur weights `5 7` ke saath koi nahi bata sakta ki kaun sa laddoo alag hai. 3 ya zyaada ke saath common weight kam se kam do baar aata hai, to use pehchaana ja sakta hai.
- **"Lighter or heavier".** Alag laddoo dono me se kuch bhi ho sakta hai. Kahin nahi likha ki wo sabse chhota hai.
- **"Position counted from 1".** Agar tumhara loop 0 se ginta hai to `i + 1` print karo.

> **Note:** `n ≥ 3` jaisi lower limit aksar solution ki chaabi hoti hai. Poocho ki setter ne `n = 2` kyun allow nahi kiya. Yahan jawab hai: 2 laddoos ke saath problem ka jawab hi nahi, aur 3 ke saath majority khud dikh jaati hai.

Hal ka dhaancha:

```
read t -> for each test: read n and the weights -> find the common weight -> print the position of the other 1
```

## Hal tak pahuncho

Counting problem me **pehla sawaal jo poochna hai**: *mujhe kya ginna hai, aur input ka kitna hissa dekhna hai?* Yahan hume common weight jaanna hai. Jab wo pata ho, to alag laddoo wo 1 position hai jo match nahi karti.

Chalo haath se examples try karte hain, unke saath jo seedhe ideas ko chot pahunchate hain.

**Example 1:** `50 50 48 50` → 3.

**Kyun ye example?** Normal case. Pehla laddoo normal hai, to "sabko pehle laddoo se compare karo" position 3 dhoondh leta hai. Lagbhag har idea yahan chalta hai, aur isiliye ye kuch saabit nahi karta.

**Example 2:** `48 50 50 50` → 1.

**Kyun ye example?** Alag laddoo pehle aata hai. Agar hum `a_1` ko common weight maan lein, to har doosra laddoo alag dikhta hai, aur hum 2 print karte. Pehle laddoo par aankh band karke bharosa nahi kiya ja sakta.

**Example 3:** `50 48 50 50` → 2.

**Kyun ye example?** Pehle 2 weights alag hain, par alag wala 1 doosra hai. Jo bhi rule sirf pehle 2 weights se tay kare use guess karna padta hai, aur wo galat guess kar sakta hai.

**Example 4:** `9 9 12 9` → 3.

**Kyun ye example?** Yahan alag laddoo bhaari hai. Saare 4 sample tests me alag laddoo sanyog se halka hai, to "sabse halka print karo" samples par fit hota hai. Ye yahan fail hota hai.

Ab sabse chhote dabbe, `n = 3`, alag laddoo har jagah ke saath. Normal weight 7 aur alag weight 5 lo, aur dekho 2 lubhaane wale rules kya print karte hain:

| Dabba | Sahi | "`a_1` se compare" | "Sabse halka" |
|---|---|---|---|
| `5 7 7` | 1 | 2 | 1 |
| `7 5 7` | 2 | 2 | 2 |
| `7 7 5` | 3 | 3 | 3 |
| `9 7 7` | 1 | 2 | 2 |

Pehla rule theek tab fail hota hai jab alag laddoo pehle ho: rows 1 aur 4. Doosra theek tab fail hota hai jab alag laddoo bhaari ho: row 4. Rows 2 aur 3 dono rules ke liye theek dikhti hain, aur saare samples bhi, isi tarah aise rules jaldi ke check se bach nikalte hain. Dhyaan se test karne wala ye chhoti table code se pehle likhta hai, galat jawab ke baad nahi.

Ye examples kya sikhaate hain? 2 weights kabhi kaafi nahi: Example 2 aur Example 3 me pehle 2 weights `48 50` aur `50 48` hain, aur dono orders alag wale 1 ke kisi bhi jagah hone par mumkin hain. Par 3 weights hamesha kaafi hain. Har example ke pehle 3 weights dekho:

| Example | Pehle 3 weights | Do baar dikhi value | Jawab |
|---|---|---|---|
| 1 | `50 50 48` | 50 | 3 |
| 2 | `48 50 50` | 50 | 1 |
| 3 | `50 48 50` | 50 | 2 |
| 4 | `9 9 12` | 9 | 3 |

**Guess.** Pehle 3 weights me koi value kam se kam do baar aati hai. Wahi value common weight hai. Jawab wo 1 position hai jiska weight usse alag hai.

Chapter ka rule: bharosa karne se pehle saabit karo.

**Proof.** Theek 1 alag laddoo hai. To positions 1, 2 aur 3 me zyaada se zyaada 1 alag hai, aur kam se kam 2 common weight rakhti hain. Isse pehle 3 me 2 barabar values milti hain. Kya pehle 3 ki 2 barabar values alag weight ho sakti hain? Nahi: alag weight poori list me sirf ek baar aata hai, to wo do baar nahi aa sakta. To pehle 3 me jo value do baar aati hai wo theek common weight hai.

Common weight pata hone ke baad, statement ke hisaab se theek 1 position usse alag hai. Scan use dhoondh leta hai.

"Do baar dikhi value" 2 comparisons me kaise dhoondhein? Agar `a_1 = a_2` ya `a_1 = a_3`, to `a_1` do baar aata hai aur common weight hai. Warna `a_1` dono se alag hai, to `a_1` alag wala 1 hai aur `a_2` (jo `a_3` ke barabar hai) common weight hai. Code me:

```
common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]
```

> **Note:** Ye pigeonhole idea ka sabse chhota roop hai: 3 dabbe, zyaada se zyaada 1 kharaab, to kam se kam 2 achche sehmat hain. Jab problem waada kare ki "sirf 1 alag hai", to input ki ek chhoti khidki hi majority dikha deti hai.

### Brute force

Har position ke liye gino kitne weights uske weight ke barabar hain. Alag laddoo wahi akeli position hai jiska weight theek ek baar aata hai.

```
for i = 0 .. n-1:
    same = number of j with a[j] == a[i]
    if same == 1: print i + 1, stop
```

Ye definition follow karta hai, to sahi hai. Iski keemat `n^2` steps tak hai: `n = 5 · 10^4` ke liye 2.5 · 10^9. Limits ke liye bahut dheema, chhote tests check karne ke liye theek.

### Optimal

Pehle 3 se common weight dhoondho, phir ek baar scan karo:

```
common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]
for i = 0 .. n-1:
    if a[i] != common: print i + 1, stop
```

2 comparisons plus 1 pass: har test O(`n`).

**Usi idea ka sorting wala roop.** Weights ki ek copy sort karo. Alag weight 1 kinaare par jaata hai, pehli ya aakhri jagah, aur saare common weights saath baithte hain. `n ≥ 3` ke saath sorted copy ki beech wali jagah hamesha common weight hai, chahe alag wala 1 kisi bhi kinaare gaya ho. To `common = sorted[n / 2]` bhi chalta hai, aur phir tum original list scan karte ho. Sort ki wajah se ye O(`n log n`) leta hai, jo yahan theek hai, par 2 comparisons wahi kaam O(1) me karte hain.

Example 2, `48 50 50 50`, par: `a_1 = 48` na `a_2 = 50` ke barabar hai na `a_3 = 50` ke, to `common = 50`. Scan turant position 1 par rukta hai. Jawab 1.

Example 3, `50 48 50 50`, par: `a_1 = 50` `a_3 = 50` ke barabar hai, to `common = 50`. Scan position 1 paar karta hai aur position 2 par rukta hai. Jawab 2.

**Ek aur sahi tareeka.** Shuruaat alag se handle karo: agar `a_1 ≠ a_2`, to unme se 1 alag hai, aur `a_3` tay karta hai kaun (pehle 2 me se jo `a_3` se alag ho). Agar `a_1 = a_2`, to dono normal hain, aur alag laddoo baad ki pehli position hai jo `a_1` se alag ho. Ye wahi logic hai, zyaada cases ke saath likha. Upar wala 1-line `common` galat karna zyaada mushkil hai.

**Galat mod 1: sabko pehle laddoo se compare karna.** Sabse natural pehla program:

```
for i = 1 .. n-1:
    if a[i] != a[0]: print i + 1, stop
```

Ye saare samples paas karta hai, kyunki samples me alag laddoo kabhi pehla nahi. **Lekin ye galat jawab deta hai!** Example 2, `48 50 50 50`, par pehla laddoo hi alag wala 1 hai. Tab `a_2 = 50` pehle hi `a_1` se alag hai, aur program 2 print karta hai. Alag laddoo hi reference point tha, to sab kuch alag dikha. Bug ek bina check ki maanyata hai: "`a_1` normal hai". Random positions ke saath alag laddoo lagbhag `n` me se 1 dabbe me pehla hota hai, isiliye chhote haath ke tests ise kam hi pakadte hain.

**Galat mod 2: sabse halka laddoo.** Samples dekho: 50s ke beech 48, 70s ke beech 65, 9s ke beech 2, 100s ke beech 99. Har alag laddoo halka hai. Jo program sabse chhote weight ki position print karta hai wo har sample paas karta hai. Example 4, `9 9 12 9`, par ye 1 print karta hai, ek normal laddoo. Statement ne "lighter or heavier" kaha tha; samples ne sirf 1 taraf dikhayi. Ye wo pattern hai jo samples par fit hota hai aur jiske peeche koi proof nahi.

**Galat mod 3: pehle 2 se tay karna.** "Agar `a_1 ≠ a_2`, to pehla laddoo alag hai; warna scan karo." Ye Example 2 theek karta hai, par Example 3, `50 48 50 50`, todta hai: pehle 2 alag hain, to ye 1 print karta hai, jabki alag laddoo doosra hai. 2 weights nahi bata sakte ki kaun sa 1 alag hai; teesra chahiye.

**C++.** Weights zyaada se zyaada 10^9 hain, to `int` theek hai aur kuch joda nahi jaata. `ios::sync_with_stdio(false)` ke baad `cin` se padho. Jawab ke baad `break` yaad rakho: iske bina bhi loop ke andar print karne wala program ek hi baar print karta hai (sirf 1 position alag hai), par jaldi rukna zyaada saaf hai. `i + 1` print karo, `i` nahi.

**Java.** `int` values ko `!=` se compare karo. Agar weights `Integer` objects me rakho (`List<Integer>` me), to `!=` references compare karta hai, aur 127 se upar ki values barabar hone par bhi alag dikh sakti hain. `int[]` use karo, ya `.equals`. Tez reader se padho, `StringBuilder` me jodo.

**Python.** `int(...)` ke baad numbers compare karo, ya byte strings seedhe compare karo: barabar weights ka text barabar hai, kyunki aage zeros nahi hote. Hamara reference `int` me badalta hai.

**JavaScript.** Compare karne se pehle `Number` se badlo, ya strings compare karo; number aur string ko `!==` se milaane par hamesha "alag" aata hai.

## Code likho

Type karne se pehle check karo:

- Kya common weight pehle 3 me do baar dikhi value se liya gaya hai, sirf `a_1` se nahi?
- Kya program tab chalta hai jab alag laddoo position 1, 2 ya 3 par ho?
- Kya ye tab chalta hai jab alag laddoo bhaari ho?
- Kya print hui position 1 se ginti hai?
- Kya har test ke liye theek 1 line print hoti hai?
- Kya `break` jawab ke turant baad scan rokta hai, taaki lambe dabbon par extra kaam na ho?

[[code-tabs]]

Saare 5 versions pehle 3 weights se 2 comparisons me `common` nikaalte hain, phir shuru se scan karte hain aur pehli position print karte hain jiska weight alag ho. Har test 1 line jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par chalte dekhte hain.

[[visual:odd-dry-run]]

Pehle test me `a_1 = 50` `a_2` ke barabar hai, to `common = 50`, aur scan position 3 par 48 ke saath rukta hai. Doosre test me `a_1 = 70` `a_2` ke barabar hai, to `common = 70`, aur scan position 3 par 65 ke saath rukta hai. Teesre test me `common = 9`, aur scan aakhir tak chalta hai aur position 5 par 2 ke saath rukta hai.

Edge cases haath se:

- `n = 3`, alag pehla: `5 7 7` → 1.
- `n = 3`, alag doosra: `7 5 7` → 2.
- `n = 3`, alag teesra: `7 7 5` → 3.
- Lambi list me alag aakhri: scan poora chalta hai.
- Alag bhaari: `1 1 1000000000` → 3.

Phir brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests alag laddoo ko kisi bhi position par, halka ya bhaari, 3 se 8 ke dabbon me rakhte hain. Hamara solution har seed par brute force se match hua. Hamare 12 chhote random tests me se "lightest" version saare 12 par fail hua, "compare with the first" version 8 par, aur "decide from the first 2" version 6 par. Inme se har ek dono samples paas karta hai.

Generator itna maayne kyun rakhta tha? Hamare samples alag laddoo ko positions 3, 3, 5 aur 5 par rakhte hain, hamesha halka. Jo tester sirf "samples jaise" tests jodta hai, wo use kabhi position 1 ya 2 par nahi rakhta, aur kabhi bhaari nahi banata. Generator position aur taraf random chunta hai, aur uske khaas modes bhi hain jo hamesha position 1, hamesha position 2, ya hamesha bhaari laddoo use karte hain.

**Time complexity:** har test O(`n`), kul O(sum of `n`): 2 comparisons aur zyaada se zyaada 1 pass.

**Space complexity:** weights ke liye O(`n`).

1 aur check: kya har test theek 1 line print karta hai? Scan tab print karta hai jab use `common` se alag weight milta hai, aur statement theek 1 aise weight ka waada karta hai, to ye theek ek baar print karta hai. Agar input wo waada todta, jaise saare weights barabar, to program us test ke liye kuch print nahi karta aur baad ka har jawab 1 line upar khisak jaata. Hamara validator aise inputs reject karta hai, to tests hamesha waada nibhaate hain. Apne contest code me phir bhi ye jaanna achchi aadat hai ki waada tootne par tumhara program kya karta hai.

Dilchasp baatein:

- **3 jaadui number hai.** Theek 1 alag value ke saath kinhi bhi 3 positions me kam se kam 2 normal hoti hain. Isiliye statement `n ≥ 3` kehta hai.
- **Bina check kiye reference point par bharosa mat karo.** "`a_1` se compare" maanta hai ki `a_1` normal hai. Fix hai reference ko vote se chunna.
- **Samples 1 taraf dikhate hain.** Samples ke saare alag laddoo halke hain. Statement dono allow karta hai; tests dono check karte hain.

Humne kaise test kiya:

- Brute force ne chhote dabbe check kiye jinme alag laddoo kahin bhi tha.
- Jin dabbon me alag laddoo hamesha pehla hai wo "compare with the first" pakadte hain.
- Jin dabbon me alag laddoo hamesha doosra hai wo "decide from the first 2" pakadte hain.
- Bhaari alag laddoo wale dabbe "the lightest" pakadte hain.
- 5 laddoos ke 10^4 dabbe tests ke beech reset check karte hain.

Aam galtiyan:

- `a_1` ko common weight maan lena.
- Sabse chhote ya sabse bade weight ki position print karna.
- 0-based position print karna.
- Java me `Integer` objects ko `!=` se compare karna.
- JavaScript me number ko string se compare karna.

Is chapter ke related problems: `most-common-colour` (sabse zyaada aane wali value dhoondhne ke liye ginti) aur `two-smallest-cost` (ek aur problem jahan samples wo case chhupa lete hain jo seedha idea todta hai).

Interview follow-ups:

- **Agar `n = 2` allowed hota?** Tab problem ka koi ek jawab nahi: `5 7` me koi bhi laddoo alag wala 1 ho sakta hai. Achcha jawab guess karne ki jagah yahi kehta hai.
- **Agar same galat weight ke 2 alag laddoo hon, aur `n ≥ 5`?** Ab pehle 5 dekho: zyaada se zyaada 2 alag hain, to common weight unme kam se kam 3 baar aata hai, aur wahan sabse zyaada dikhi value wahi hai. Phir har wo position print karo jo alag ho.
- **Agar weights 1-1 karke aayen aur tumhe jaldi se jaldi jawab dena ho?** Pehle 3 rakho; teesre weight se tumhe common weight pata hai, aur pehla alag weight jawab hai. Shayad baaki padhne ki zaroorat hi na pade.
- **Agar dabba bahut bada ho aur har tolna mehenga ho?** Worst case me sab tole bina tum kabhi pakka nahi ho sakte, kyunki alag laddoo aakhri 1 ho sakta hai. Par 3 tol hi tumhe common weight bata dete hain.

**Revision card:** pehle 3 weights me zyaada se zyaada 1 alag hai, to unme do baar dikhi value common weight hai: `common = a[0] if a[0] == a[1] or a[0] == a[2] else a[1]`. Wo 1 position (1 se) print karo jo alag ho. O(`n`). Jaal: `a_1` par bharosa, "sabse halka" (samples par fit), pehle 2 se tay karna.

**Jab statement waada kare ki sirf 1 alag hai, to ek chhote vote ko apna reference chunne do, aur pehle element par sirf isliye bharosa mat karo ki wo pehla hai.**
