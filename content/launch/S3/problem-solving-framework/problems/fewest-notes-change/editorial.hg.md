## Samasya

**2000, 500, 200, 100, 50, 20, 10, 5, 2 aur 1 rupees ke pieces se `q` amounts me se har ek ko sabse kam pieces me theek-theek chukao. Har amount ke liye pieces ki ginti aur har value ke kitne pieces, 2000 se 1 tak, print karo.**

```
Input:
3
3888
6
2500

Output:
12 1 3 1 1 1 1 1 1 1 1
2 0 0 0 0 0 0 0 1 0 1
2 1 1 0 0 0 0 0 0 0 0
```

3888 = 2000 + 3 · 500 + 200 + 100 + 50 + 20 + 10 + 5 + 2 + 1: 12 pieces. 6 = 5 + 1: 2 pieces. 2500 = 2000 + 500: 2 pieces.

## Samasya samjho

Polya ke 4 steps ek baar aur: **samjho**, **plan**, **chalao**, **peeche mud kar dekho**. Is baar step 4 kuch khaas karta hai: wo sirf humara code nahi, khud idea ko check karta hai.

Apne shabdon me: Lakshmi Mysuru me ek cooperative bank branch ki cashier hai. Log use amounts dene ko kehte hain. Uske paas 10 values ke anginat pieces hain: 2000, 500, 200, 100, 50, 20, 10, 5, 2 aur 1 rupees (notes aur sikke saath me; har 1 ko hum "piece" kehte hain). Har amount ke liye wo jitne ho sake utne kam pieces dena chahti hai, aur uske register ko har value ki ginti chahiye.

Statement ko tod kar dekho:

- **Theek amount.** Koi chhutta wapas nahi aata. Pieces milkar amount ke barabar hone chahiye.
- **Sabse kam pieces.** Chukaane ke saare tareekon me se wo jisme pieces ki ginti sabse kam ho.
- **Breakdown print hota hai.** Har line me 11 numbers: total, phir 2000, 500, 200, 100, 50, 20, 10, 5, 2 aur 1 ki ginti, isi order me.
- **Set tay hai.** Yahi 10 values aur koi nahi. Ye detail bahut maayne rakhegi.

Ab limits:

- Ek amount 10^18 tak hai. 10^18 / 2000 = 2000 ke 5·10^14 notes. Ye ginti 32-bit `int` (2147483647 tak) me nahi aati. Har ginti aur total ko 64 bits chahiye.
- 10000 tak amounts. Har ek ka jawab jaldi dena hai; jo bhi tareeka ek baar me 1 piece deta hai, wo 1 amount ke liye 5·10^14 steps karta hai.

Output ke sawaal:

- Kya breakdown do-arthi ho sakta hai? Agar 2 alag breakdowns ek jaise sabse kam pieces use karte, to humein tie rule chahiye hota. Is set ke liye aisa kabhi nahi hota; ise hum step 4 me check karenge.
- Amount 1 ka kya? 1 ka 1 piece: `1 0 0 0 0 0 0 0 0 0 1`.

> **Note:** Jo problem kehti hai "in sikkon se", wo aksar apni mushkil sikkon ke set me chhupaati hai. Doosri values ke saath wahi sawaal bilkul alag tareeka maang sakta hai, isliye exact set step 1 ka hissa hai.

Hal pata nahi, par dhaancha pata hai:

```
for each amount: decide how many of each value -> print the total and the 10 counts
```

## Hal tak pahuncho

Step 2 hai plan. Chalo kuch amounts haath se chukaate hain, jaise cashier karti hai.

**Example 1:** 3888 → `12 1 3 1 1 1 1 1 1 1 1`.

**Kyun ye example?** Isme har value ek ya zyaada baar aati hai, to hum poori prakriya dekhte hain. Cashier sabse bade fit hone wale note se shuru karti hai: 2000 ka 1 note, bachte hain 1888. Phir 500 3 baar fit hota hai, bachte hain 388. Phir 200 ek baar (188), 100 ek baar (88), 50 ek baar (38), 20 ek baar (18), 10 ek baar (8), 5 ek baar (3), 2 ek baar (1), 1 ek baar (0). 12 pieces. Is "sabse bada pehle" tareeke ko **greedy** kehte hain.

**Example 2:** 6 → `2 0 0 0 0 0 0 0 1 0 1`.

**Kyun ye example?** Chhote amounts ko chukaane ke kai tareeke hain: 6 = 5 + 1 (2 pieces), 2 + 2 + 2 (3 pieces), 2 + 2 + 1 + 1 (4 pieces), wagairah. Greedy 5 + 1 chunta hai, aur 2 pieces sabse achcha hai. Ab tak greedy jeet raha hai.

**Example 3:** 2500 → `2 1 1 0 0 0 0 0 0 0 0`.

**Kyun ye example?** Ye dikhata hai ki order kyun maayne rakhta hai: 2000 + 500 2 pieces hain, jabki 500 ke 5 notes 5 pieces. Jo greedy 2000 se pehle 500 dekhta hai, wo doosra chunta hai.

**Example 4:** 10^18 → 2000 ke 5·10^14 notes.

**Kyun ye example?** Koi haath aur koi loop 5·10^14 notes 1 ke baad 1 nahi gin sakta. Humein division chahiye: `10^18 / 2000`. Aur ginti ko 64 bits chahiye.

Humare haathon ne kya kiya? Har baar humne poochha "sabse badi value kitni baar fit hoti hai?" aur jo bacha usse agli value par chale gaye. Humne kabhi peeche jaakar pehle ka faisla nahi badla. Yahi greedy tareeke ki pehchaan hai: 1 pass, koi pachhtawa nahi. "Koi pachhtawa nahi" safe hai ya nahi, yahi wo sawaal hai jiska jawab bharosa karne se pehle dena hai.

Step 2 ke edge cases:

- Amount 1, aur 5 se neeche ke doosre amounts.
- 4 = 2 + 2: ek hi value ke 2 pieces.
- 2000 ke multiples: sirf 2000 ke notes.
- 3888 ya 1999 jaise amounts jo bahut values use karte hain.
- 10^18 aur doosre bahut bade amounts.

### Brute force

Greedy sahi "lagta" hai, par lagna hi wo cheez hai jise step 4 ko test karna chahiye. To humein ek tareeka chahiye jo greedy par bilkul bharosa na kare. Wo hai 0 se upar saare amounts par ek **dynamic programme** (DP):

```
fewest[0] = 0
for v = 1 .. A:
    fewest[v] = 1 + min over every value d <= v of fewest[v - d]
```

`v` ke optimal payment ka aakhri piece koi value `d` hai; baaki `v - d` chukaata hai, aur wo bhi optimal hona chahiye. Har `d` aazmane se har sambhaavna cover hoti hai, to `fewest[v]` sach me minimum hai. Breakdown print karne ke liye `A` se peeche chalo: aisi value `d` lo jisme `fewest[A - d] = fewest[A] - 1` ho, use gino, aur `A - d` se aage badho.

Chalo 6 ke liye peeche chalte hain. Table shuru hoti hai `fewest[0..6] = 0, 1, 1, 2, 2, 1, 2`. `fewest[6] = 2`. Kaunsi value `d` `fewest[6 - d] = 1` deti hai? `d = 5` `fewest[1] = 1` deta hai, to ek 5 lo aur 1 se aage badho. `fewest[1] = 1` aur `d = 1` `fewest[0] = 0` deta hai: ek 1 lo. Breakdown 5 + 1 hai, greedy jaisa hi, bina kisi greedy soch ke mila.

Ye saaf taur par sahi hai aur saaf taur par slow: ye `A + 1` entries ki table bharta hai, har ek par 10 checks. `A = 10^5` ke liye ye 10^6 steps hain, theek. `A = 10^18` ke liye namumkin: akeli table ko duniya me maujood memory se zyaada chahiye. To DP lagbhag 10^5 tak ke amounts ka checker hai, humara hal nahi.

### Optimal

Plan greedy hai, ek baar me 1 note ki jagah division se:

```
rest = amount
for d in 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1:
    count[d] = rest / d      (integer division)
    rest = rest - count[d] * d
total = sum of the counts
```

Har amount par 10 divisions, amount kitna bhi bada ho.

Par kya greedy sach me optimal hai? Kuch sikkon ke sets ke liye nahi hai. Values {1, 3, 4} aur amount 6 lo. Greedy 4 leta hai, phir 1, phir 1: 3 sikke. Par 3 + 3 2 sikke hain. To "sabse bada pehle" prakriti ka niyam nahi hai. Humein dikhana hai ki ye **humare** set ke liye kaam karta hai.

Wajah ye hai. Sabse kam pieces wala koi bhi payment lo. Usme inme se koi group kabhi nahi ho sakta, kyunki har ek ko usi sum ke kam pieces se badla ja sakta hai:

```
1 + 1             -> 2             (2 pieces -> 1)
2 + 2 + 2         -> 5 + 1         (3 -> 2)
2 + 2 + 1         -> 5             (3 -> 1)
5 + 5             -> 10            (2 -> 1)
10 + 10           -> 20            (2 -> 1)
20 + 20 + 20      -> 50 + 10       (3 -> 2)
20 + 20 + 10      -> 50            (3 -> 1)
50 + 50           -> 100           (2 -> 1)
100 + 100         -> 200           (2 -> 1)
200 + 200 + 200   -> 500 + 100     (3 -> 2)
200 + 200 + 100   -> 500           (3 -> 1)
500 + 500 + 500 + 500 -> 2000      (4 -> 1)
```

To optimal payment me, kisi value se **chhote** pieces milkar zyaada se zyaada kitne ho sakte hain? 5 se neeche: zyaada se zyaada 2 + 2 = 4. 10 se neeche: zyaada se zyaada 5 + 4 = 9. 20 se neeche: 19. 50 se neeche: 20 + 20 + 9 = 49. 100 se neeche: 99. 200 se neeche: 199. 500 se neeche: 200 + 200 + 99 = 499. 2000 se neeche: 3 · 500 + 499 = 1999. Har baar chhote pieces milkar **agli value se kam** rehte hain.

Ab 2000 ke notes dekho. 2000 se neeche ke pieces milkar zyaada se zyaada 1999 hain. To optimal payment ko theek `amount / 2000` notes 2000 ke use karne honge, greedy jitne hi: 1 kam hone par baaki ko chhote pieces se kam se kam 2000 chahiye hote. Phir yahi tark bache hue par 500 ke liye kaam karta hai, phir 200 ke liye, aur aise hi 1 tak. Har step par optimal payment theek utna leta hai jitna greedy. To greedy optimal hai, aur optimal breakdown ek hi hai.

3888 par dekho. Kya koi optimal payment 2000 ke 0 notes use kar sakta hai? Tab baaki pieces ko poore 3888 chukaane honge, par humne abhi dikhaya ki optimal payment me 2000 se neeche ke pieces milkar zyaada se zyaada 1999 hain. Namumkin. To wo theek 1 note 2000 ka use karta hai aur 1888 baaki se chukaata hai. Kya wo iske liye 500 ke sirf 2 notes use kar sakta hai? Tab 500 se neeche ke pieces ko 888 chukaana padta, jo 499 se zyaada hai. Phir namumkin. Aur aise hi list me neeche tak.

> **Note:** Greedy ek daava hai, muft me use karne wala tareeka nahi. Ya to apne input ke liye use prove karo (jaise upar), ya use ek aise tareeke ke khilaaf test karo jo us par bharosa nahi karta (step 4 ka DP). Sabse achcha dono.

**Galat mod 1: galat order me greedy.** Koi values ko us order me type karta hai jisme wo unhe sabse zyaada use karta hai: pehle 500, phir 2000, phir baaki. Loop wahi greedy loop hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye 2500 ko 500 ke 5 notes se chukaata hai, aur 3888 ko 500 ke 7 notes aur 8 chhote pieces se: 12 ki jagah 15 pieces. Humara proof ghatte order me "agli value" use karta tha; 2000 se pehle 500 ho to usme se kuch bhi nahi tikta. Loop se pehle values ko bade se chhote me sort karo.

**Galat mod 2: ek baar me 1 note.** Jo loop sabse bada fit hone wala note dhoondhta hai, use ek baar ghataata hai aur dohraata hai, wo sahi breakdown deta hai. 10^18 ke liye wo 5·10^14 baar ghoomta hai. 10^9 ghoomne per second par bhi 1 amount ke liye lagbhag 6 din chahiye. Division wahi kaam 1 step me karta hai.

**Galat mod 3: ginti `int` me.** "Notes ki ginti chhoti hoti hai." Yahan nahi. Sample 3 par `int` ginti wale C++ program ne 10^18 ke liye 500000000000000 ki jagah 2000 ke `1382236160` notes print kiye: asli ginti apne neeche ke 32 bits tak kati hui.

**C++.** Amount, rest, har ginti aur total ke liye `long long`. 2 `long long` ke saath division `rest / d` exact hai.

**Java.** Har jagah `long` aur `Long.parseLong`. Humara reference amounts ko `BufferedReader` se line by line padhta hai.

**Python.** `divmod` ya `//` aur `-`; integers kabhi overflow nahi hote.

**JavaScript.** 10^18 2^53 se bahut aage hai: `number` khud amount ko round kar dega. Amount aur ginti ke liye `BigInt` lo; `BigInt` par `/` integer division hai.

## Code likho

Step 3 hai plan chalana. Saaf dhaancha 1 helper hai, `pay(amount)`, jo 10 ginti lautaata hai; main loop har amount padhta hai, `pay` bulaata hai, ginti jodta hai, aur 1 output line banata hai. Humara Python reference bilkul aise hi likha hai.

Type karne se pehle sanity checks:

- Kya values ki list 2000 se 1 tak sorted hai?
- Kya amount, ginti aur total 64-bit hain (ya JavaScript me `BigInt`)?
- Kya output order total ke baad 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1 hai?
- Kya har ginti print hoti hai, 0 hone par bhi?

1 aur baat khud input hai. Ek amount me 19 digits tak hain. C++ me `long long` me `cin >> amount` use exact padhta hai. Java me `Long.parseLong` padhta hai; `Integer.parseInt` pehle bade amount par exception phenk dega. JavaScript me `Number("999999999999999999")` kisi bhi arithmetic se pehle hi 1000000000000000000 par round ho jaata hai, isliye string ko seedha `BigInt` me jaana chahiye.

[[code-tabs]]

C++ code 10 values ko ek constant array me rakhta hai, `rest` ko har ek se divide karta hai, aur 11 numbers 1 output string me jodta hai. Java `long` aur `StringBuilder` ke saath wahi karta hai. Python ka `pay` helper ginti ki list lautaata hai, aur main loop `sum(counts)` ke baad list print karta hai.

## Jaancho aur seekho

Step 4 hai peeche mud kar dekhna. Pehle amount 3888 par dry run.

[[visual:notes-dry-run]]

2000 3888 me ek baar jaata hai, 1888 bachte hain. 500 3 baar jaata hai, 388 bachte hain. 200 ek baar 188 chhodta hai, 100 ek baar 88, 50 ek baar 38, 20 ek baar 18, 10 ek baar 8, 5 ek baar 3, 2 ek baar 1, aur 1 ek baar 0. Ginti milkar 12 hai.

Step 2 ke edge cases, haath se:

- 1: 1 ka sirf 1 piece.
- 4: 2 do baar jaata hai, kuch nahi bachta: `2` pieces.
- 6000: 2000 ke 3 notes, baaki saari ginti 0.
- 1999: 3 · 500, 2 · 200, 50, 2 · 20, 5, 2 · 2: 11 pieces.
- 10^18: 2000 ke 5·10^14 notes, aur kuch nahi.

Ab stress test, aur yahan ye code nahi, idea check karta hai. DP kabhi greedy nahi maanta; agar kisi amount ke liye greedy galat hota, to 2 alag hote.

```
for i in $(seq 1 200); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Har test me 3000 tak ke 30 amounts hain; saare 200 tests mile. Humne DP ko ek baar 1 se 30000 tak har amount par bhi chalaya, uski ginti greedy se milaate hue aur ginte hue ki har amount ke kitne optimal breakdowns hain. Greedy har baar optimal tha, aur har amount ka theek 1 optimal breakdown tha. Wahi DP set {1, 3, 4} par chalao aur wo turant amount 6 bata deta hai: greedy 3 sikke, DP 2.

Fail hona kaisa dikhta? Humne wahi loop us program ke saath chalaya jo 2000 se pehle 500 rakhta hai. Wo bilkul pehle seed par fail hua: 30 me se kai amounts 2000 se upar the, aur unke liye 2 outputs total aur pehli 2 ginti me alag the. Loop ne test print karke ruk gaya, aur amount itna chhota tha ki haath se chuka kar galti dekhi ja sake.

> **Note:** Greedy idea ke liye stress test wo experiment hai jo idea ki pushti karta hai ya use maar deta hai. Use hamesha aise sikkon ke set par bhi chalao jahan tumhe greedy ke fail hone ki ummeed ho, taaki pakka ho ki tumhara test failure dekh sakta hai.

**Time complexity:** O(q · 10). Har amount par 10 divisions.

**Space complexity:** Output ke alawa O(1).

Dilchasp baatein:

- **Greedy tab kaam karta hai jab optimal payment me chhote pieces kabhi agli value tak nahi pahunch sakte.** Exchange table is set ke liye yahi saabit karti hai.
- **Proof uniqueness bhi deta hai.** Har ginti majboor hai, to todne ke liye koi tie nahi.
- **Division dohraav ki jagah leta hai.** "2000 jitni baar fit ho utni baar lo" 1 division hai, loop nahi.

Humne ise kaise test kiya:

- DP ne har chhota aur beech ka test check kiya (10^5 tak ke amounts).
- 10^18 ke paas ke amounts `int` ginti pakadte hain aur 1-note-ek-baar wale loop ko rok dete hain.
- 2500 aur 3888 jaise amounts galat order wala greedy pakadte hain.
- 1 se 19 tak har digit ginti wale amounts bade numbers ka padhna aur print karna check karte hain.

Aam galtiyan:

- Values bade se chhote me sorted nahi.
- Ginti ya total `int` me.
- Ek baar me 1 note ghataana.
- Bina check kiye kisi aur sikkon ke set par greedy use karna.

Is chapter ki related problems: `chocolate-break-count` (proof har strategy aazmane ki jagah leta hai) aur `equalise-by-increments` (exchange argument: ek move doosri taraf se dekha hua).

Interview follow-ups:

- **Agar 2000 ka note band ho jaaye, to sabse badi value 500 ho?** Use list se hata do. Exchange table phir bhi kaam karti hai: 500 se neeche pieces milkar zyaada se zyaada 499 hain. Greedy optimal rehta hai.
- **Agar use har piece list karna ho, har line me 1 value?** 10^18 ke liye ye 5·10^14 lines hain, kisi bhi output ki kshamta se kahin zyaada. Isiliye problem ginti maangti hai: amount bahut bada ho tab bhi jawab chhota hona chahiye.
- **Agar values {1, 3, 4} hoti?** Greedy fail hota hai (6 = 3 + 3). DP use karo, jo lagbhag 10^6 ya 10^7 tak ke amounts ke liye kaam karta hai.
- **Agar cashier ke paas har note ki seemit ginti ho?** Tab greedy humare set ke liye bhi fail ho sakta hai: 5 ka 1 sikka, bahut saare 2 aur koi 1 nahi ho to greedy 6 ko 5 se chukaata hai aur phir aakhri 1 nahi chuka paata, jabki 2 + 2 + 2 kaam karta hai. Iske liye aisa DP chahiye jo ye bhi gine ki har piece ke kitne bache hain.

**Revision card:** values 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1 ke liye sabse bade se greedy optimal aur unique hai: optimal payment me chhote pieces kabhi agli value tak nahi pahunchte. Division use karo, baar baar ghataana nahi; ginti 64 bits me. Doosre sets (jaise {1, 3, 4}) ke liye DP se check karo.

**Greedy par bharosa karne se pehle use prove karo ya aise tareeke ke khilaaf test karo jo us par bharosa nahi karta: yahan dono haan kehte hain, {1, 3, 4} ke liye DP na kehta hai.**
