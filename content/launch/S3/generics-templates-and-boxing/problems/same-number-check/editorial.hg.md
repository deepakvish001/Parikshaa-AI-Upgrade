## Samasya

**Meera har payment ek notebook me likhti hai, aur uska UPI app apni alag list rakhta hai. `n` lines me se har line par notebook ki amount `a` aur app ki amount `b` milti hai. Barabar ho to `YES` print karo, warna `NO`.**

```
Input:
5
100 100
128 128
-129 -129
1000000000 999999999
-7 7

Output:
YES
YES
YES
NO
NO
```

Pehli teen lines match karti hain. Chauthi me 1 ka farak hai. Paanchvi me digits same hain par sign alag.

## Samasya samjho

Kaam bahut aasan lagta hai: do numbers compare karo. Isiliye to ye is chapter me hai. Comparison aasan hai; numbers ke liye sahi **type** chunna wahan hai jahan log phisalte hain.

> **Note:** Java me `int` aur `Integer` dikhte ek jaise hain par `==` ke saath alag chalte hain. Ye sawaal usi ko pakadne ke liye bana hai.

Statement ko tod kar dekho:

- **Har line ek alag sawaal hai.** Har line ka ek jawab print karte hain.
- **Barabar matlab same number.** −7 aur 7 barabar nahi hain.
- **Amounts negative ho sakti hain** (refund).

### Input ke sawaal

- Kitni lines? **1 se 4 · 10^4.**
- Amount kitni badi ho sakti hai? **Absolute value me 10^9 tak.**
- Kya ye 32-bit `int` me aati hai? **Haan.** `int` me 2147483647 tak aata hai.

### Output ke sawaal

- `YES` ya `NO`, capital letters me, har line me ek.

## Hal tak pahuncho

Chalo kuch lines haath se karte hain.

**Example 1:** `100 100` → YES.

**Kyun ye example?** Ye chhota, seedha match hai. Lagbhag har program ise sahi karta hai, isliye ye bugs ko chhupa deta hai.

**Example 2:** `128 128` → YES.

**Kyun ye example?** 128 range −128..127 ke theek bahar hai. Java me yahi wo range hai jahan `Integer` objects par `==` sanyog se chal jaata hai. 128 par wo chalna band kar deta hai.

**Example 3:** `16777217 16777216` → NO.

**Kyun ye example?** 16777216 = 2^24. `float` kisi number ke sirf 24 bits rakhta hai, isliye in dono me farak nahi kar paata.

**Example 4:** `-7 7` → NO.

**Kyun ye example?** Ye unhe pakadta hai jo absolute values compare karte hain.

Observations:

- Rule ek line ka hai: `a == b`.
- Har value 32-bit `int` me aati hai, to C++ aur Java me `int` sahi type hai.
- Khatra rule me nahi hai. Khatra hai aisa type jo number ko theek-theek na rakhe, ya aisa `==` jo number ke alawa kuch aur compare kare.

### Brute force

Dono numbers `int` me padho aur `==` se compare karo. Yahi poora hal hai. Isse dheema koi tareeka likhne layak nahi. Dilchasp hissa galat raaste hain, to chalo unhe dhyaan se dekhte hain.

**Galat raasta 1: list me Java `Integer`.** Maan lo tum pehle saari values `ArrayList<Integer>` me rakhte ho aur baad me compare karte ho:

```
if (notebook.get(i) == app.get(i)) ...
```

`get` ek `Integer` object deta hai, `int` nahi. Do objects par `==` poochhta hai "kya ye same object hain?". Wo numbers ko dekhta hi nahi. **Lekin ye galat jawab deta hai!** `128 128` par `NO` print hota hai.

To `100 100` par abhi bhi `YES` kyun? Jab Java `int` ko `Integer` me box karta hai (autoboxing), wo `Integer.valueOf` bulata hai. −128 se 127 tak ki values ke liye `valueOf` cache se ek shared object deta hai. To dono 100 same object hain, aur `==` sanyog se true hai. 128 ke liye Java do naye objects banata hai, aur `==` false hai.

Pehle sample par trace karo. Line 1: dono 100 cached object hain, to `YES`. Line 2: 128 ke do naye objects, to `NO`. Line 3: −129 ke do naye objects, to `NO`. Lines 4 aur 5 waise bhi `NO` hain. Program `YES YES YES NO NO` ki jagah `YES NO NO NO NO` print karta hai. 3 barabar lines me se sirf 1 bachti hai.

> **Note:** Ilaaj hai `a.equals(b)`, ya pehle unbox karna: `int x = notebook.get(i);`. Jab `==` ki ek taraf `int` ho, Java doosri taraf ko unbox karke numbers compare karta hai.

**Galat raasta 2: Python `is`.** `a is b` bhi poochhta hai "same object?". CPython −5 se 256 tak har int ka ek shared object rakhta hai, isliye chhoti values pass hoti hain aur −129 par `NO` aata hai. Python me numbers ke liye hamesha `==` lo.

**Galat raasta 3: C++ `float`.** `float a, b; cin >> a >> b;` bekasoor lagta hai. `float` 24 bits ki precision rakhta hai. 2^24 = 16777216 tak har integer exact hai, par uske upar kuch padosi ek hi `float` share karte hain. To `16777217 16777216` par `YES` aata hai, aur `1000000000 999999999` par bhi. `double` 53 bits rakhta hai aur yahan exact hota, par poore numbers ke liye imaandaar type `int` hai.

### Optimal

Brute force jaisa hi: har line par ek comparison, sahi types ke saath.

C++ me ek chhota template likhte hain:

```
template <typename T>
bool same(const T& a, const T& b) { return a == b; }
```

aur use `int` ke saath bulate hain. Template khud kabhi problem nahi hai; jo type hum use dete hain wo hai. `same<int>` sahi hai. `same<float>` bhi khushi se compile hota hai aur galat hai.

Java me hum **jaan-boojh kar primitives chunte hain**: `int a, b` aur `a == b`. Na boxing, na cache, na surprise.

Boxing ke do aur kharche jaanne layak hain:

- **Memory.** `int` 4 bytes ka hai. `Integer` lagbhag 16 bytes ka object hai, upar se uska 4 se 8 byte ka reference. 10^6 `Integer` values ki list 20 MB le sakti hai jahan `int[]` 4 MB leta hai.
- **Null.** `Integer` `null` ho sakta hai. `null` ko unbox karna (jaise missing key par `int x = map.get(key);`) `NullPointerException` phenkta hai.

## Code likho

Pehle sanity checks:

- Kya values `int` me padhi gayin (`float` nahi, `short` nahi)?
- Java me kya `==` ki dono taraf primitives hain? Agar `Integer` rakhte ho, to kya `equals` use kiya?
- Kya output `YES` / `NO` capitals me, har line me ek, ek hi string me bana?

[[code-tabs]]

> **Note:** Java reference `StreamTokenizer` se padhta hai. Wo numbers `double` me deta hai, jo 2^53 tak har value ke liye exact hai, isliye yahan `int` me cast karne se kuch nahi khota.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain.

[[visual:same-dry-run]]

**Time complexity (samay):** O(n), har line par ek comparison.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Java me ek hi `==` ke do matlab hain.** Primitives par wo values compare karta hai. Objects par references.
- **Cache se bugs random lagte hain.** 127 chalta hai, 128 fail. Sirf chhote numbers wale tests ise kabhi nahi dikhate.
- **Float "dot wala number" nahi hai.** Wo 24 bits precision wala number hai. Poore numbers ke liye integers lo.

Aam galtiyan:

- Java me `Integer == Integer`.
- Python me `is`.
- Poore numbers ko `float` me padhna.

Is chapter ke related sawaal: `bigger-of-two-any` (do types ke liye ek template) aur `generic-pair-ranking` (jahan wahi `Integer ==` ka jaal ek sort tod deta hai).

Interview follow-ups:

- Agar values 10^18 tak jaayein? `long long` / `long` lo. Java me `Long` ka cache bhi −128..127 hai, to wahi jaal wahan bhi hai.
- `Integer a = 127, b = 127; a == b` kya print karta hai? `true`. 128 ke saath? `false`. `a.equals(b)` ke saath? Dono baar `true`.

**Revision card:** numbers ko numbers ki tarah compare karo: `int` aur `==`, ya `Integer` par `equals`; kabhi `is` nahi, poore numbers ke liye kabhi `float` nahi.

**Objects par `==` poochhta hai "same dabba?", "same number?" nahi.**
