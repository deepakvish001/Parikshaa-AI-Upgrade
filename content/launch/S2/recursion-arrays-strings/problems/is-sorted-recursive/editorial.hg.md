## Samasya

**Har array ke liye `SORTED` print karo agar har value agli value se zyada nahi hai, warna pehla index `i` jahan `a[i] > a[i + 1]`, aisi recursive jaanch se jo ek index aage badhati hai.**

```text
Input        Output
3            SORTED
4            1
3 5 5 8      SORTED
3
1 6 2
1
7
```

`3 5 5 8` me har jodi theek hai, aur bagal-bagal ke do 5 bhi chalte hain. `1 6 2` me index 1 wali jodi neeche jaati hai, kyunki `6 > 2`. Ek value wale array me koi jodi hi nahi, to wo `SORTED` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me akela shabd "sorted" kaafi nahi. Poochho: "Kya barabar padosi chalte hain?" aur "Sorted na ho to kya lautana hai?" Ye do jawab code ko do alag jagahon par badalte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **arrays** milte hain. Har ek alag se jaancha jaata hai.
- Array theek hai jab **padosiyon ki har jodi** ke liye `a[i] ≤ a[i + 1]`. Ise **non-decreasing** kehte hain.
- **Barabar padosi theek hain.** `5 5` kram nahi todta. Ye zaroori hai.
- Agar array theek nahi hai, to hum ek **index** print karte hain, aur wo neeche jaane wali **pehli** jodi ka hona chahiye, 0 se gina hua.
- Agar array theek hai, to hum shabd `SORTED` print karte hain, koi number nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int firstDrop(const vector<long long>& a, int i) {
    // base case: no pair left from i        -> -1
    // base case: a[i] > a[i + 1]            -> i
    // otherwise: check the pairs from i + 1 on
}
```

Abhi har detail nahi pata, par input (array aur ek index), output (ek index ya `-1`), aur idea pata hai: har call me ek jodi.

### Arrays ke baare me sawaal

- Kya array khaali ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya isme sirf ek value ho sakti hai? **Haan.** Tab ye `SORTED` hai.
- Kya values dohra sakti hain? **Haan**, aur barabar padosi chalte hain.
- Kya values negative ho sakti hain? **Haan**, `-10^9` se `10^9` tak.

### Size ke baare me sawaal

- Ek array kitna lamba hai? **5000 tak**, to recursion zyada se zyada 5000 calls gehri.
- Kul kitni values? **10^5 tak**, to kul kaam chhota hai.

### Output ke baare me sawaal

- Sorted array ke liye kya print karein? **Shabd `SORTED`.**
- Index ki range kya hai? **0 se `n - 2` tak**: jodi ki baayein wali value.
- Kai jagah girawat ho to kaunsi? **Pehli**, sabse chhota index.

> **Note:** Ye sawaal chhote dikhte hain, par har ek code badalta hai. Agar barabar padosi na chalte, to ek `>` `>=` ban jaata. Agar aakhri girawat chahiye hoti, to search ulti disha me jaati.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 4 9      ->  SORTED
```

**Kyun ye example?** Sabse simple sorted array: har value pichhli se badi. Ek achhi pehli jaanch ki galti se kuch report na ho.

```text
3 5 5 8    ->  SORTED
```

**Kyun ye example?** Isme do barabar padosi hain. `≤` ki jagah `<` wali jaanch yahan index 1 report karti hai, jo galat hai.

```text
1 9 2 8 3  ->  1
```

**Kyun ye example?** Do girawat hain, index 1 par (`9 > 2`) aur index 3 par (`8 > 3`). Hume pehli print karni hai. Saath hi, har value pehli value 1 se kam se kam barabar hai, to jo jaanch `a[0]` se compare karti hai wo `SORTED` kehti hai, jo galat hai.

```text
7          ->  SORTED
```

**Kyun ye example?** Ek value, koi jodi nahi. Base case ko kisi bhi comparison se pehle ise sambhaalna chahiye, warna code `a[1]` padhta hai, jo hai hi nahi.

Haath se chalane ke liye hum `1 6 2` aur `3 5 5 8` lenge. Ye chhote hain, ek sorted hai aur ek nahi, aur ek me barabari hai.

Kuch observations:

- Sorted hona sirf **padosiyon** ki baat hai. Agar padosiyon ki har jodi theek hai, to poora array kram me hai; door ki values compare karne ki kabhi zaroorat nahi.
- `n` values ke array me theek `n - 1` padosi jodiyan hain: `(0, 1)`, `(1, 2)`, ..., `(n - 2, n - 1)`.
- Jawab pehli girawat honi chahiye, to ek milte hi hum ruk jaate hain. Uske baad kuch bhi jawab nahi badal sakta.
- Agar `i` wali jodi theek hai, to "`i` se aage" ka jawab theek "`i + 1` se aage" ka jawab hai.

Aakhri line pehle se ek recursion hai. Chalo sabse seedhe idea se shuru karke use aakaar dete hain.

### Brute force

Kai logon ka pehla idea saari jodiyon par loop hai:

```python
answer = "SORTED"
for i in range(n - 1):
    if a[i] > a[i + 1]:
        answer = str(i)
        break
```

Chalo `1 6 2` par index 0 se chalate hain: `a[0] = 1`, `a[1] = 6`, `1 > 6` galat hai. `a[1] = 6`, `a[2] = 2`, `6 > 2` sahi hai, to jawab `1` hai aur hum ruk jaate hain. `3 5 5 8` par: `3 > 5` galat, `5 > 5` galat, `5 > 8` galat. Loop `SORTED` ke saath khatam hota hai.

Ye sahi hai, aur `O(n)` hai. Yahan bhi do detail aasani se galat ho jaati hain: loop `n - 2` tak chalna chahiye (range `range(n - 1)`), `n - 1` tak nahi, aur `break` hona chahiye, warna loop chalta rehta hai aur jawab **aakhri** girawat ban jaata hai.

Brute force dheema nahi hai. Par is chapter me kaam yahi jaanch ek index par recursion ki tarah dekhna hai. Loop hamare recursive jawab ko jaanchne me madad karta hai.

### Optimal

Chalo observations ko ek function `first_drop(a, i)` me badalte hain: "index `i` ya uske baad ki pehli girawat".

**Base case 1.** Agar `i + 1 >= n`, to koi jodi `(i, i + 1)` nahi bachi. Kuch neeche nahi ja sakta, to `-1` lautao. Ye ek value wale array (`i = 0`, `n = 1`) aur har lambe array ke end ko dhakta hai.

**Base case 2.** Agar `a[i] > a[i + 1]`, to `i` wali jodi neeche jaati hai. `i` lautao. Ye pehli hai, kyunki hum index `i` tak tabhi pahunchte hain jab har pichhli jodi jaanchi ja chuki aur theek thi.

**Recursive case.** Warna `i` wali jodi theek hai, to `i` se aage ki pehli girawat `i + 1` se aage ki pehli girawat hai. Yahan aata hai **leap of faith**: bharosa karo ki `first_drop(a, i + 1)` theek wahi lautata hai, aur use bina badle lautao.

```python
def first_drop(a, i):
    if i + 1 >= len(a):
        return -1
    if a[i] > a[i + 1]:
        return i
    return first_drop(a, i + 1)
```

Kram par dhyaan do. End check **pehle** aata hai, `a[i + 1]` padhne se pehle. Yahi kram hume array ke andar rakhta hai.

Chalo `1 6 2` par haath se chalate hain, index 0 se shuru karke:

```text
firstDrop(a, 0): 1 > 6? no          -> ask index 1
  firstDrop(a, 1): 6 > 2? yes       -> return 1
firstDrop(a, 0) returns 1
```

- `i = 0`: jodi `(0, 1)` hai. `1 > 6` galat hai, to hum index 1 wali call se poochhte hain aur intezaar karte hain.
- `i = 1`: jodi `(1, 2)` hai. `6 > 2` sahi hai. Ye call 1 lautati hai.
- Wapas `i = 0` me: jo 1 mila, use bina badle lautata hai. Hum `1` print karte hain.

Aur `3 5 5 8` par:

```text
firstDrop(a, 0): 3 > 5? no          -> ask index 1
  firstDrop(a, 1): 5 > 5? no        -> ask index 2
    firstDrop(a, 2): 5 > 8? no      -> ask index 3
      firstDrop(a, 3): 3 + 1 >= 4   -> return -1
```

- `5 > 5` galat hai, to barabari paar ho jaati hai, jaisa hona chahiye.
- `i = 3` par koi `a[4]` nahi hai, to base case bina kuch padhe `-1` lautata hai.
- Har frame `-1` ko wapas upar bhejta hai. Hum `SORTED` print karte hain.

Leap of faith par yahan bharosa kyun kar sakte hain? Arrays ko daayein end se socho. Aakhri index ke liye `first_drop(a, n - 1)` base case hai aur `-1` lautata hai, jo sahi hai: ek value ki koi jodi nahi. Ab maan lo `i + 1` wali call sahi hai, `i` kuch bhi ho. `i` wali call ya to `i` par girawat dekhti hai aur `i` lautati hai, jo sahi hai kyunki ye abhi dekhi ja rahi sabse baayein jagah hai, ya koi girawat nahi dekhti aur `i + 1` ka jawab lautati hai, jise hum abhi sahi maan chuke. To `i` wali call bhi sahi hai. Kadam-kadam ye `i = 0` tak pahunchta hai. Is chapter ki har recursion ke peeche yahi soch hai, aur isiliye hume saare 5000 frames dimaag me follow nahi karne padte.

Stack kitna gehra jaata hai? 5000 values ke sorted array par calls `i = 0, 1, ..., 4999` chalti hain, to sabse gehre pal par 5000 frames khule hote hain. Java ka default stack lagbhag 10^4 chhote frames rakhta hai aur JavaScript ka bhi itna hi, to 5000 hamari har bhasha me surakshit hai. Agar array me 10^6 values ho sakti, to yahi code stack overflow se crash hota, aur loop sahi chunaav hota. Gehraai ki seema jaanna recursion aur loop me se chunne ka hissa hai.

Loop aur recursion ek hi kadam hain, bas alag kapdon me. Loop ka variable `i` parameter `i` ban jaata hai. Loop ki shart `i < n - 1` base case `i + 1 >= n` ban jaati hai (ulti jaanch, kyunki base case batata hai kab **rukna** hai). `break` `return i` ban jaata hai. Kadam `i += 1` `i + 1` wali call ban jaata hai. Agar tum dono disha me ek ko doosre me badal sakte ho, to tum dono samajhte ho.

Jo mila uska recap:

1. Sirf padosi jodiyan maayne rakhti hain.
2. Ek call ek jodi jaanchti hai; end check pehle aata hai.
3. Pehli girawat wahi pehla base case hai jahan hum pahunchte hain, kyunki hum baayein se daayein chalte hain.

> **Note:** Array reference se jaata hai, isliye har call wahi array share karti hai. Har call me `a[i + 1..]` ki nayi copy banana lagbhag `n² / 2` values copy karta, `n = 5000` ke liye 12.5 million. Index aage badhane ka koi kharch nahi.

Ab ek galat raasta jo dekhna chahiye. Lalchane wala base case hai "`i == n`, `-1` lautao", bilkul linear search jaisa. Chalo `3 5 5 8` par aazmaate hain. `i = 3` par jaanch `i == 4` galat hai, to code `a[3] > a[4]` compare karta hai. Par `a[4]` array ke bahar hai. Python me ye `IndexError` hai; C++ me ye **undefined behaviour** hai: program array ke baad jo bhi bytes pade hain unhe padhta hai, aur jawab kismat par depend karta hai. **Seekh: jab call do values dekhti hai, `a[i]` aur `a[i + 1]`, to base case ko ek kadam pehle rukna chahiye, `i + 1 >= n` par.**

Doosra galat raasta: "har value kam se kam pehli value jitni honi chahiye". Sorting jaisa lagta hai, par `1 9 2 8 3` ise paar kar leta hai, kyunki koi value 1 se chhoti nahi, aur wo array saaf taur par sorted nahi hai. **Seekh: kram har value aur uske padosi ki baat hai, har value aur pehli value ki nahi.**

Teesra: girawat ki jaanch ke liye `a[i] >= a[i + 1]` lena. Tab `5 5` girawat gina jaata hai, aur `3 5 5 8` `1` print karta hai. **Seekh: theek niyam padho. Non-decreasing barabari chalne deta hai; strictly increasing nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya end check `i + 1 >= n` `a[i + 1]` padhne se pehle hota hai? Haan, ye pehli line hai.
- Kya girawat ki jaanch strict `>` hai, taaki barabari paar ho? Haan.
- Kya jawab pehli girawat hai? Haan, ek milte hi hum lauta dete hain.
- Kya ek value wala array `SORTED` print karta hai? Haan, turant `0 + 1 >= 1`.
- Kya har jaanch `i = 0` se shuru hoti hai, array reference se bhej kar? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do base cases ke kram aur ek comparison ke nishaan me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `3 5 5 8` ke liye chaar jodiyan jaanchi gayi, `1 6 2` ke liye do, aur `7` ke liye ek bhi nahi.

[[visual:is-sorted-recursive-dry-run]]

### Time complexity kya hai?

`n` values ka ek array zyada se zyada `n` calls karta hai, har ek `O(1)`, to ye `O(n)` hai. Saare arrays par time complexity `O(sum of n)` hai, kul zyada se zyada 10^5 calls.

### Space complexity kya hai?

Stack me zyada se zyada `n` frames hote hain, har jodi ka ek aur aakhri call ka ek, to sabse gehre array ke liye `O(n)` extra jagah. Arrays khud ek hi baar rakhe jaate hain.

### Dilchasp observations

- Hum kabhi aisi values compare nahi karte jo padosi na hon, phir bhi poore array ke baare me jaan lete hain. Kram ek **local** property hai: agar har kadam theek hai, to poora safar theek hai.
- Recursion pehli girawat par ruk jaati hai. Unsorted array par ye ek hi call ke baad khatam ho sakti hai, jabki sorted array ko hamesha saari `n` calls chahiye.
- Recursive call function ka aakhri kaam hai, aur uska jawab bina badle upar jaata hai. `break` wala loop theek yahi karta hai; aisi har simple recursion ka ek loop version hota hai.
- Sorting khud S3 me aati hai. Array pehle se sorted hai ya nahi, ye jaanchna unme se kai algorithms ka pehla kadam hai, aur sort karne ke baad ek kaam ka sanity check bhi.

### Khud likh sakne wala test plan

Submit karne se pehle paanch chhote arrays aur har ek ka umeed wala jawab likho:

- `7`: ek value, `SORTED`.
- `4 4`: barabari, `SORTED`.
- `4 3`: index 0 par girawat, `0`.
- `1 2 3 2`: girawat sirf aakhri jodi par, `2`.
- `1 9 2 8 3`: do girawat aur chhoti pehli value, `1`.

Ye paanch upar ke har base case aur har galat raaste ko dhakte hain. Code chalane se **pehle** umeed wale jawab likhna science of learning ki ek aadat hai: jo andaaza galat nikle wo us jawab se kahin behtar yaad rehta hai jo sirf padha gaya ho.

### Aam galtiyan

- Girawat ke liye `>=` lena, to barabar padosi report ho jaate hain.
- Har value ko padosi ki jagah `a[0]` se compare karna.
- Base case `i == n`, jo aakhri call me `a[n]` padhta hai.
- Shabd `SORTED` ki jagah `-1` print karna.
- Daayein end se search karna, jo pehli nahi, aakhri girawat deta hai.

### Edge cases jo hamare tests jaanchte hain

Ek value wale arrays, do barabar values, do values jo neeche jaati hain, barabar values ki lambi qatar jiske turant baad girawat, girawat sirf bilkul aakhri jodi par, index 0 par girawat, saari values barabar, negative values, extreme values `-10^9` aur `10^9`, aur sabse gehri recursion ke liye 5000 values ke arrays.

### Related problems

`first-index-recursive` array par isi tarah chalta hai aur pehle match par rukta hai. `array-max-recursive` aur `array-sum-recursive` bina jaldi ruke har value dekhte hain. `string-palindrome-recursive` is problem ki tarah har call me do values compare karta hai, par dono end se ek saath.

### Interview follow-ups

- "Strictly increasing ke liye jaancho." `>` ko `>=` kar do. Ab barabari girawat ginti hai.
- "Saari girawat gino." `(a[i] > a[i + 1]) + count(a, i + 1)` lautao, end par 0; jaldi rukna nahi hai.
- "Kya array kisi bhi disha me sorted hai?" Non-decreasing aur non-increasing (nishaan ulta karke) dono ki jaanch chalao, aur agar koi bhi paas ho to haan kaho.
- "Letters ki string ke liye karo." Wahi code: characters numbers ki tarah compare hote hain.

**Reflection naye idea ko purane se jodta hai: arrays chapter ki padosi jaanch ek index ka function ban jaati hai, aur do base cases, "koi jodi nahi bachi" aur "ye jodi neeche jaati hai", poora jawab uthaate hain.**
