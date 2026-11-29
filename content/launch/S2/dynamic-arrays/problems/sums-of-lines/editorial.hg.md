## Samasya

**Input me `t` lines hain, har din ki ek. Har line me anjaan ginti ke integers hain, shayad ek bhi nahi. Har din ke liye print karo ki usme kitne numbers hain aur unka jod, phir sabse bade jod wala din print karo (tie par pehla). `parseLine`, `sumOf` aur `bestLine` likho.**

```text
Input                                Output
4                                    3 13
5 -2 10                              0 0
                                     1 -7
-7                                   3 3000000000
1000000000 1000000000 1000000000     4
```

Din 1 me teen numbers hain, jod `13`. Din 2 ek khaali line hai: zero numbers, jod `0`. Din 3 me sirf `-7` hai. Din 4 me 10^9 ke teen numbers hain, isliye uska jod `3000000000` hai, sabse bada. Output ki aakhri line `4` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me sabse zaroori sawaal numbers ke baare me hai hi nahi. Wo **input ki shakal** ke baare me hai: "Mujhe kaise pata chalega ki ek din kahan khatam hota hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Pehli line me `t` hai, dinon ki ginti. Ye ginti hume pata hai.
- Agli `t` lines me har line **ek din** hai. Line kisi ginti se shuru **nahi** hoti. Din kahan khatam hota hai, ye sirf isliye pata hai kyunki line khatam hoti hai.
- Line **khaali** ho sakti hai. Wo 0 numbers aur jod 0 wala din hai. Ye zaroori hai: khaali line bhi ek din hai, aur wo bhi `0 0` print karti hai.
- Har din ke liye hum **do numbers** print karte hain: ginti aur jod.
- Ant me hum **ek aur line** print karte hain: sabse bade jod wale din ka number, 1 se gina hua. Tie par aisa **pehla** din.

Koi logic likhne se pehle, chalo code ka dhaancha likhte hain. Teen chhote kaam hain, isliye teen functions hain:

```cpp
vector<long long> parseLine(const string& line) {
    // the numbers written on one line, in a new list
}

long long sumOf(const vector<long long>& nums) {
    // the sum of a list
}

int bestLine(const vector<long long>& sums) {
    // the day (from 1) with the largest sum; the first one on a tie
}
```

Andar ka code abhi nahi pata. Par har ek me kya jaata hai aur kya aata hai, ye pata hai, aur ye bhi ki unhe kaun bulata hai: `main` ek line padhta hai, use `parseLine` ko deta hai, list ko `sumOf` ko deta hai, jod ko ek list `sums` me rakhta hai, aur ant me `sums` ko `bestLine` ko deta hai.

### Lines ke baare me sawaal

- Kya line batati hai ki usme kitne numbers hain? **Nahi.** Poori mushkil yahi hai.
- Kya line khaali ho sakti hai? **Haan.**
- Ek line me kitne numbers ho sakte hain? **10^4 tak.**
- Numbers kaise alag hain? **Single spaces se**, shuru ya ant me koi space nahi.
- Kitne din? **10^4 tak**, aur sab mila kar zyada se zyada 6·10^4 numbers.

> **Note:** "Kitni values?" ke yahan do alag jawab hain. Dinon ki ginti di hui hai (`t`). Ek din ki values ki ginti **nahi** di hui, isliye har din ke numbers ek aisi list me jaane chahiye jo khaali shuru ho aur badhe: ek dynamic array.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan.** Jaane wala paisa negative hai.
- Kya zero ho sakta hai? **Haan.**
- Kitna bada? **-10^9 aur 10^9 ke beech.** Ek number `int` me aa jaata hai.
- Ek **jod** kitna bada ho sakta hai? **10^9 ke 10^4 numbers 10^13 banate hain.** Ye `int` me **nahi** aata, jiski sabse badi value 2,147,483,647 hai, lagbhag 2.1·10^9. 10^9 ke teen numbers bhi ise paar kar jaate hain.

### Best din ke baare me sawaal

- Kya har jod negative ho sakta hai? **Haan.** Tab best din wo hai jo zero ke sabse paas hai, aur wo phir bhi ek asli din number hai.
- Kya khaali line best din ho sakti hai? **Haan.** Uska jod `0` har negative jod ko harata hai.
- Do din tie ho to? **Pehla print karo.**

### Output ke baare me sawaal

- "ginti jod" ki `t` lines, phir best din ki ek line. Yaani `t + 1` lines.

Ab input aur output samajh aa gaye. Mushkil hissa saaf hai: padhna. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4
5 -2 10
            (an empty line)
-7
1000000000 1000000000 1000000000
->  3 13 / 0 0 / 1 -7 / 3 3000000000 / best day 4
```

**Kyun ye example?** Isme ek normal din, ek khaali din, ek number wala din, aur ek aisa din hai jiska jod `int` me nahi aata. Chaar din, chaar alag jaal.

```text
3
-5 -1
-6
-3 -3
->  2 -6 / 1 -6 / 2 -6 / best day 1
```

**Kyun ye example?** Har jod ek hi negative number hai. Ye tie ka niyam (pehla din jeetta hai) jaanchta hai, aur ye bhi ki koi jod 0 se upar na ho tab bhi best din milta hai.

```text
3
-1

-2 -3
->  1 -1 / 0 0 / 2 -5 / best day 2
```

**Kyun ye example?** Khaali din jod `0` ke saath jeetta hai. Jo program khaali lines chhod deta hai, ya apna "best" kisi ajeeb jagah se shuru karta hai, wo yahan fail hota hai.

```text
2
7 7 7
7
->  3 21 / 1 7 / best day 1
```

**Kyun ye example?** Din 2 me wahi number hai jo din 1 me, par kam baar. Ye yaad dilata hai ki ginti kitne numbers ki hai, alag numbers ki nahi.

Haath se chalane ke liye hum pehla example lenge. Isme har tarah ka din hai, aur ye itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Din ki ginti bas padhne ke baad uski **list ka size** hai.
- Ek din ka jod aur ginti kisi doosre din par nahi tike.
- Best din ko saare jod chahiye, par un par sirf **ek pass**.
- Dinon ko jodne wali ek hi cheez hai: lines ka kram.

### Brute force

Python me sabse seedha idea: poora input padho, har newline par todo, aur har line ke liye bhasha ke apne tools lagao.

```python
lines = sys.stdin.read().split("\n")
t = int(lines[0])
sums = []
for k in range(1, t + 1):
    nums = [int(w) for w in lines[k].split()]
    sums.append(sum(nums))
    print(len(nums), sums[-1])
print(sums.index(max(sums)) + 1)
```

Ye sahi hai. Python ke integers kabhi overflow nahi hote, `split()` khaali line ke liye khaali list deta hai, aur `index` maximum ki pehli position lautata hai, jo theek tie ka niyam hai. Par ye un teen ideas ko chhupa deta hai jinke baare me samasya asal me hai, aur C++ aur Java code theek inhi jagah galat hota hai: **ek line kaise padhein**, **anjaan size ki list kaise bharein**, aur **jod kitna bada ho sakta hai**. To chalo har tukda khud banate hain.

### Optimal

**Tukda 1: ek poori line padhna.** C++ me `cin >> x` ek number padhta hai aur usse pehle ke **har space aur newline ko chhod deta hai**. Jab input kehta hai "n, phir n numbers", tab ye badhiya hai. Yahan ye museebat hai. `cin >> x` dekh hi nahi sakta ki line kahan khatam hoti hai. Hamare example par ye `5 -2 10 -7 1000000000 ...` ko ek lambi dhaara ki tarah padhega, aur khaali din bina nishaan ke gayab ho jaayega.

Lines ki izzat karne wala tool `getline(cin, line)` hai. Ye agle `'\n'` tak ke har character ko padhta hai, unhe string `line` me rakhta hai, aur `'\n'` ko phenk deta hai. Khaali line khaali string deti hai. Java me yahi tool `br.readLine()` hai (hamari `In` class ise `in.line()` ki tarah deti hai).

> **Note:** Dono tarah ka padhna theek hai. Sawaal ye hai ki input format kya vaada karta hai. "Ek ginti, phir utne numbers" ka matlab numbers padho. "Line group ko khatam karti hai" ka matlab lines padho.

**Tukda 2: bacha hua newline.** `t` ko hum ab bhi `cin >> t` se padhte hain, kyunki wo ek number hai. Chalo input ke pehle characters, `4\n5 -2 10\n`, par dekhte hain kya hota hai:

- `cin >> t` `4` padhta hai aur `'\n'` se **theek pehle** ruk jaata hai.
- Agar ab `getline(cin, line)` bulao, to wo us `'\n'` tak padhta hai: kuch nahi. To `line` `""` hai.

Wo khaali string din 1 nahi hai. Wo line 1 ka bacha hissa hai. Isliye hum loop se **pehle ek baar aur** `getline` bulate hain, use khaane ke liye. Uske baad har `getline` theek ek din padhta hai. Java me `in.nextInt()` `readLine` se poori pehli line padh leta hai, isliye pehla `in.line()` seedha din 1 se shuru hota hai, aur khaane ko kuch nahi bachta.

**Tukda 3: line se list tak.** Ab hamare paas `"5 -2 10"` jaisi string hai. Hume uske numbers ek list me chahiye, aur hume nahi pata ki kitne hain. C++ me `stringstream` hai: ye string ko ek chhoti input dhaara bana deta hai, aur phir `>>` us par `cin` jaisa hi chalta hai, par **string ke ant par ruk jaata hai**.

```python
def parse_line(line):
    nums = []
    for word in line.split():
        nums.append(int(word))
    return nums
```

C++ me loop `stringstream ss(line); while (ss >> x) nums.push_back(x);` hai. Jab line khaali ho, pehla `ss >> x` turant fail hota hai, loop kabhi nahi chalta, aur `nums` khaali rehta hai. Java me `StringTokenizer st = new StringTokenizer(line);` aur `while (st.hasMoreTokens()) nums.add(Long.parseLong(st.nextToken()));`. Din ki ginti phir `nums.size()` hai.

**Tukda 4: jod.** 10^9 ke 10^4 numbers ka jod 10^13 hai. Isliye jod `long long` (C++) ya `long` (Java) me rehta hai, 0 se shuru.

```python
def sum_of(nums):
    total = 0
    for x in nums:
        total += x
    return total
```

**Tukda 5: best din.** Hum ab tak ke best din ka **index** rakhte hain. Index 0 se shuru karte hain, jo din 1 hai, ek asli din. Phir din `k` par tabhi jaate hain jab uska jod **strictly bada** ho. Tie hume nahi hilata, isliye pehla din jeetta hai.

```python
def best_line(sums):
    best = 0
    for k in range(1, len(sums)):
        if sums[k] > sums[best]:
            best = k
    return best + 1
```

Chalo pehle example par poori cheez haath se chalate hain, index 0 se:

- `t = 4` padho. Line 1 ka bacha hissa khaao.
- Din 1: `line = "5 -2 10"`. `nums = 5 -2 10`, size 3. `total = 5 - 2 + 10 = 13`. `3 13` print karo. `sums = 13`.
- Din 2: `line = ""`. `nums` khaali hai, size 0. `total = 0`. `0 0` print karo. `sums = 13 0`.
- Din 3: `line = "-7"`. Size 1, `total = -7`. `1 -7` print karo. `sums = 13 0 -7`.
- Din 4: 10^9 ke teen numbers. Size 3, `total = 3000000000`. `3 3000000000` print karo. `sums = 13 0 -7 3000000000`.
- `bestLine`: `best = 0` se shuru (jod 13). `k = 1`: `0 > 13`? Nahi. `k = 2`: `-7 > 13`? Nahi. `k = 3`: `3000000000 > 13`? Haan, `best = 3`. `3 + 1 = 4` lautao.

Output mil gaya.

Ab galat raaston ko dekhte hain, kyunki har ek ek asli program hai jo log likhte hain.

**Galat raasta 1: shabd-dar-shabd padhna.** "Main bas har ek `t` din ke liye `cin >> word` karunga." Hamare example par pehla `cin >> word` `"5"` deta hai, doosra `"-2"`, teesra `"10"`, chautha `"-7"`. Har din ek number jaisa dikhta hai, khaali din gayab ho jaata hai, aur saari gintiyan galat hain. **Seekh: `>>` newline ko space jaisa maanta hai. Jab lines ka matlab ho, to lines padho.**

**Galat raasta 2: line 1 ka bacha hissa khaana bhool jaana.** Loop `cin >> t` ke turant baad `getline` bulata hai. Din 1 `""` aata hai, isliye program uske liye `0 0` print karta hai. Din 2 ko din 1 ka text milta hai, din 3 ko khaali din, aur aise hi, har ek ek line late. Asli aakhri din kabhi padha hi nahi jaata. **Seekh: `cin >>` ke baad newline ab bhi intezaar kar raha hai. `getline` par jaane se pehle use ek baar khaao.**

**Galat raasta 3: `int` jod.** Java me `int total = 0;` aur phir 10^9 ke teen numbers jodna. Jod 3,000,000,000 2,147,483,647 se bada hai, isliye wo ghoom kar `-1294967296` ban jaata hai. Program din 4 ke liye negative jod print karta hai, aur phir din 1 best din lagta hai. **Seekh: type chunne se pehle sabse badi value ko sabse badi ginti se guna karo.**

**Galat raasta 4: best jod 0 se shuru.** "`bestSum = 0` aur `best = 0` se shuru karo, aur jod bada ho to badlo." Doosre example me har jod `-6` hai, koi 0 ko nahi harata, aur program `0` print karta hai, jo koi din nahi. **Seekh: running maximum ko ek asli element se shuru karo, yahan din 1 se.**

> **Note:** Dekho har galat raasta kuch tests pass kar leta hai. Galat raasta 3 chhote numbers wale har din par pass hai. Galat raasta 4 tab pass hai jab koi jod positive ho. Isiliye hamare hidden tests me 10^13 ke paas wale din aur aise inputs hain jisme har jod negative hai.

Chalo seekh ko dohraate hain:

1. Bina ginti wali line `getline` / `readLine` se padhi jaati hai, kabhi shabd-dar-shabd nahi.
2. `cin >> t` ke baad newline ek baar khaao.
3. String `stringstream` / `StringTokenizer` aur `push_back` / `add` se badhti list banti hai.
4. Jod ko 64 bits chahiye.
5. Best index din 1 se shuru hota hai aur sirf strictly bade jod par hilta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop se pehle theek **ek** `getline` hai, aur andar har din ka ek? Haan.
- Kya khaali line khaali list deti hai, taaki program `0 0` print kare? Haan, `while (ss >> x)` loop kabhi nahi chalta.
- Kya jod `long long` / `long` hai, aur 0 se shuru hota hai? Haan.
- Kya `bestLine` index 0 se shuru hota hai aur strict `>` leta hai? Haan.
- Kya hum `best + 1`, yaani din number, print karte hain, index nahi? Haan.
- Agar input jaldi khatam ho jaaye, to kya code phir bhi chalta hai? Haan: fail hua `getline` khaali line maana jaata hai, aur Java ka `in.line()` `""` lautata hai.

Java me `sums.get(k) > sums.get(best)` do `Long` objects ko `>` se milata hai. Ye surakshit hai: `>` dono ko unbox karke numbers milata hai. `==` ke saath ye numbers nahi, objects milata, isliye do `Long` ki barabari kabhi `==` se mat jaancho; `.equals` lo ya pehle `long` me unbox karo.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har din padha jaata hai, `nums` me toda jaata hai, joda jaata hai, aur `sums` me rakha jaata hai, aur ant me `bestLine` din chunta hai.

[[visual:sums-of-lines-dry-run]]

### Time complexity kya hai?

Input ka har character ek baar padha jaata hai, har number ek baar push aur ek baar joda jaata hai, aur `bestLine` `t` jodon me se har ek ko ek baar dekhta hai. Isliye Time complexity `O(total + t)` hai, jahan `total` saari lines ke numbers ki ginti hai.

### Space complexity kya hai?

`sums` ke liye `O(t)`, aur ek waqt me ek din ki list, zyada se zyada 10^4 numbers. Output text bhi `O(t)` lines hai.

### Dilchasp observations

- `stringstream` chhota sa `cin` hai. `>>` ke baare me jo kuch jaante ho wo us par chalta hai, par wo ek string ke ant par ruk jaata hai. Yahi line ko uski seema deta hai.
- Din ki ginti ka koi extra kharcha nahi: ye us list ka size hai jo hum waise bhi banate hain.
- "Pehla jeetta hai" wala tie niyam strict `>` se muft me mila. `>=` ke saath **aakhri** tie wala din jeetta.
- Khaali line wo case hai jahan `cin >>` aur `getline` sabse zyada alag hain: ek use chupchaap chhod deta hai, doosra use ek asli, khaali din dekhta hai.

### Aam galtiyan

- Har din ko `cin >> word` ya `cin >> x` se padhna.
- Line 1 ka bacha hissa khaane wala `getline` bhool jaana.
- `int` me jodna.
- Best jod 0 se shuru karna.
- Khaali lines chhod dena, jisse din numbers khisak jaate hain.
- Din number 1 se ki jagah best index 0 se print karna.

### Hamare tests kaunse edge cases jaanchte hain

Shuru me, beech me aur numbers ke beech khaali lines, har line me ek number, 10^9 ke 10^4 numbers wali ek line (jod 10^13), aisi lines jinke jod -2^31 se neeche hain, har jod negative, 0 se jeetne wala khaali din, sabse bade jod ke liye ties jisme pehla din 1 par nahi, 10^4 din, aur sab mila kar 6·10^4 numbers.

### Interview follow-ups

- "Agar lines me extra spaces ya tabs ho sakte to?" `stringstream` aur `StringTokenizer` pehle se koi bhi whitespace chhod dete hain, isliye wahi code chalta hai.
- "Agar `t` hota hi nahi, aur input bas khatam ho jaata?" C++ me `while (getline(cin, line))` loop chalao, ya Java me tab tak jab tak `readLine` `null` na lautaye.
- "Kya best din ke numbers bhi print kar sakte ho?" Best din ki list rakho, ya input ek baar aur padho; ek din me 10^4 numbers tak ho to ek list rakhna sasta hai.
- "Agar ek line 10^7 numbers lambi ho sakti to?" Tab ek line bhi badi hai. Tez reader se numbers ek-ek karke padho aur jodo, gino, bina line ki list rakhe.

**Reflection naye idea ko purane se jodta hai: line bas ek list hai jiska ant newline se mark hota hai, jaise "read until zero" me ek sentinel 0 ant mark karta tha.**
