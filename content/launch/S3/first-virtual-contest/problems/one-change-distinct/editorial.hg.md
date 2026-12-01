## Samasya

**1 se `m` tak ke designs wale `n` bangles ki har tray me tum zyaada se zyaada 1 bangle ko 1 se `m` tak ke kisi bhi design ke bangle se badal sakte ho. Tray zyaada se zyaada kitne alag designs dikha sakti hai, wo print karo.**

```
Input:
3
5 10
3 1 3 3 7
4 9
2 5 8 6
1 1
1

Output:
4
4
1
```

Pehli tray 3 designs dikhati hai: 1, 3 aur 7. Design 3 3 baar aata hai, to hum unme se 1 hata kar design 2 rakh dete hain: ab 4 designs dikhte hain. Doosri tray pehle se 4 alag designs dikhati hai. Koi bhi swap 1 design le jaata hai aur 1 laata hai, to 4 hi best hai. Teesri tray me 1 bangle hai aur stock me 1 design: 1.

## Samasya samjho

**Statement padhna.** Ye practice set ka problem B3 hai. Task chhota hai, aur code bhi chhota hai. Poori mushkil cases me hai, to chalo dheere padhte hain.

Apne shabdon me: humare paas `n` numbers ki list hai, har ek 1 se `m` tak. Hum unme se zyaada se zyaada 1 ko 1 se `m` tak ke kisi bhi number me badal sakte hain. Humein list me jitne ho sake utne alag numbers chahiye, aur wo ginti print karni hai.

Jo phrases maayne rakhte hain:

- **"zyaada se zyaada 1 bangle".** Hum kuch bhi na badlein, ye bhi chalega. To jawab tray abhi jitne alag designs dikhati hai, usse kabhi kam nahi hota.
- **"1 se `m` tak ka koi bhi design".** Naya design free nahi hai: wo stock ke `m` designs me se 1 hona chahiye. Agar saare `m` designs pehle se tray par hain, to laane ko kuch naya nahi.
- **"uski jagah".** Tray me `n` bangles hi rehte hain. To tray kabhi `n` se zyaada alag designs nahi dikha sakti, hum kuch bhi karein.
- **"`m` 10^9 tak".** Designs mark karne ke liye hum `m` size ka array nahi bana sakte. Design number bas ek label hai, aur labels ko set, map ya sorting se ginna hoga.
- **"`n` ka sum zyaada se zyaada 2 · 10^5 hai".** Har tray par 1 pass, ya 1 sort, theek hai. Har swap try karna nahi.

Chalo main quantity ko naam dete hain. Maan lo `d` tray par abhi ke alag designs ki ginti hai. Sample 1 me `3 1 3 3 7` ke liye `d = 3`, aur `2 5 8 6` ke liye `d = 4`.

Do upper limits turant saaf hain. Tray me `n` bangles hain, to jawab zyaada se zyaada `n` hai. Stock me `m` designs hain, to jawab zyaada se zyaada `m` hai. Aur 1 swap 1 bangle badalta hai, to ginti zyaada se zyaada 1 badh sakti hai: jawab zyaada se zyaada `d + 1` hai. Sawaal ye hai ki wo `d + 1` tak kab pahunchta hai.

> **Note:** Chhote contest problem me code likhne se pehle har wo bound likh lo jo tumhe dikhta hai: yahan `n`, `m` aur `d + 1`. Bahut baar jawab "sabse chhota bound" hota hai, aur proof ye check karna hai ki tum use hamesha pa sakte ho.

## Hal tak pahuncho

> **Note:** Set B, problem B3. Suggested time: 15 minute. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Haath se chhote examples, har ek me 1 seekh.

**Example 1:** `n = 5`, `m = 10`, tray `3 1 3 3 7`. Jawab 4.

**Kyun ye example?** Ye normal case hai. `d = 3`. Design 3 3 baar aata hai, to unme se 1 hatane par kuch nahi khota: designs 1, 3 aur 7 phir bhi dikhte hain. 1 se 10 tak ke kai designs tray par nahi hain, jaise 2. Ek 2 rakho, aur ginti `d + 1 = 4` ho jaati hai.

**Example 2:** `n = 4`, `m = 9`, tray `2 5 8 6`. Jawab 4.

**Kyun ye example?** Koi design repeat nahi hota, to `d = n = 4`. Hum jo bhi bangle hatayein, uska design tray se gaayab ho jaata hai, kyunki wo uski akeli copy thi. Phir hum 1 design laate hain. Sabse achhe case me wo naya hai, aur ginti 1 ghatti hai aur 1 badhti hai: phir bhi 4. To jab `d = n`, koi swap madad nahi karta.

**Example 3:** `n = 3`, `m = 2`, tray `1 2 1`. Jawab 2.

**Kyun ye example?** Design 1 repeat hota hai, to uski 1 copy hatana free hai. Par stock me sirf designs 1 aur 2 hain, aur dono tray par hain. Hum jo bhi laayein, wo pehle se wahan hai. To `d = m = 2`, aur koi swap madad nahi karta. Ye example samples me nahi hai, aur yahi wo 1 example hai jo sabse aam galat solution pakadta hai.

To swap ginti tabhi badhata hai jab 2 baatein ek saath sach hon:

1. **Hum bangle hata sakein bina uska design khoye.** Iske liye aisa design chahiye jo kam se kam 2 baar aaye. Koi design repeat hota hai theek tab jab `d < n`.
2. **Hum aisa design la sakein jo tray par nahi hai.** Iske liye 1 se `m` tak ka koi missing design chahiye. Koi design missing hai theek tab jab `d < m`.

Agar dono sach hain, jawab `d + 1` hai. Agar koi bhi fail ho, jawab `d` hai.

Ginti kabhi 2 se kyun nahi badh sakti? Tray 1 bangle khoti hai aur 1 bangle paati hai. Khoya bangle sirf ek design hata sakta hai ya kuch nahi badalta. Naya bangle sirf ek design jod sakta hai ya kuch nahi badalta. To 1 swap ginti ko -1, 0 ya +1 badalta hai. +1 ke liye hatana muft hona chahiye aur jodna kuch naya laana chahiye: theek conditions 1 aur 2. -1 tab hota hai jab hum kisi design ki akeli copy hatate hain aur aisa design laate hain jo pehle se hai. Hum ye kabhi nahi chahte, aur "zyaada se zyaada 1" humein iske bajaye swap chhodne deta hai.

Code se pehle edge cases:

- `n = 1`: tab `d = 1 = n`, to jawab 1 hai.
- `m = 1`: har bangle design 1 hai, `d = 1 = m`, jawab 1 hai.
- Saare designs alag aur `m > n`: `d = n`, jawab `n` hai.
- Stock ka har design tray par, repeats ke saath: `d = m < n`, jawab `m` hai.
- `d = n = m`: tray pehle se stock ka poora set hai.
- 10^9 ke paas ke design numbers: ye labels hain, sizes nahi.

### Brute force

Theek wahi karo jo statement allow karta hai. Bina swap ke designs gino. Phir har bangle `i` aur har mumkin naye design `v` ke liye swap karo aur alag designs gino.

```
best = number of different values in a
for i in 0 .. n-1:
    for v in useful designs:
        b = a with b[i] = v
        best = max(best, number of different values in b)
print best
```

Kaunse designs kaam ke hain? `m = 10^9` par hum saare `m` try nahi kar sakte. Par jo designs tray par nahi hain wo sab ek jaise kaam karte hain: har ek naya hai. To tray ka har design aur 1 missing design, sabse chhota wala, try karna kaafi hai. Hamara `brute.py` yahi karta hai.

Ye saaf taur par sahi hai, aur bahut slow hai. `n` bangles hain, try karne ko `d + 1` tak designs, aur har ginti `O(n)` ki hai. `n = 2 · 10^5` par ye kisi bhi time limit se bahut aage hai. Hum ise stress test ke liye rakhte hain.

### Optimal

Poora argument humare paas hai. Chalo ise proof ki tarah likhte hain ki jawab theek `min(d + 1, n, m)` hai.

**Upper bound.** Humne 3 limits dikhayi: jawab zyaada se zyaada `n` (tray ka size), zyaada se zyaada `m` (stock ka size), aur zyaada se zyaada `d + 1` (1 swap zyaada se zyaada 1 design jodta hai). To jawab zyaada se zyaada `min(d + 1, n, m)` hai.

**Hum ise hamesha pa sakte hain.** Dhyaan do ki `d ≤ n` aur `d ≤ m` hamesha sach hain: hum bangles se zyaada, ya stock se zyaada designs nahi dikha sakte.

- Agar `d < n` aur `d < m`, to `d + 1 ≤ n` aur `d + 1 ≤ m`, isliye `min(d + 1, n, m) = d + 1`. Koi design repeat hota hai, aur koi design missing hai. Repeat wale design ki 1 copy ko missing design se badlo: ginti `d + 1` ho jaati hai.
- Warna `d = n` ya `d = m`. Tab `min(d + 1, n, m) = d`, kyunki `d` pehle se limits me se 1 hai aur baaki se upar nahi. Koi swap nahi chahiye: tray abhi `d` dikhati hai.

To jawab `min(d + 1, n, m)` hai. `d` pata ho to 1 line.

**`d` ginna.** Asli kaam bas yahi hai. 3 achhe tareeke:

- **Hash set.** Har design daalo; `d` set ka size hai. Average `O(n)`. C++ me `unordered_set<int>`, Java me `HashSet<Long>` ya `HashSet<Integer>`, Python me `len(set(a))`.
- **Sorting.** Tray sort karo, phir wo positions gino jahan value apne se pehle wale 1 se alag hai. `O(n log n)`. C++ me `sort` aur phir `unique`, jo distinct hisse ka end return karta hai.
- **`m` size ka boolean array.** Ye sirf tab chalta hai jab `m` chhota ho. Yahan `m` 10^9 tak hai: 10^9 bytes ka array lagbhag 1 GB hai, memory limit se bahut upar. Use allocate karna bhi crash karega ya kill ho jaayega.

Contest me sort sabse surakshit choice hai: uska koi worst case nahi aur hashing nahi chahiye. Hum C++ aur C me ise use karte hain. Java, Python aur JavaScript me set use karte hain, kyunki wahan wo 1 chhoti line hai.

Chalo formula se samples check karte hain.

- `3 1 3 3 7`, `n = 5`, `m = 10`: `d = 3`. `min(4, 5, 10) = 4`.
- `2 5 8 6`, `n = 4`, `m = 9`: `d = 4`. `min(5, 4, 9) = 4`.
- `1`, `n = 1`, `m = 1`: `d = 1`. `min(2, 1, 1) = 1`.

Ab galat mod. Har ek ek natural pehla idea hai.

**Galat mod 1: "agar kuch repeat hota hai, jawab `d + 1` hai".** Zyaadatar log sabse pehle repeat dekhte hain. To wo `min(d + 1, n)` likhte hain: repeat hai to 1 jodo. Ye har sample pass karta hai. **Lekin ye galat jawab deta hai!** `m = 2` ke saath `1 2 1` par ye 3 print karta hai. Poore stock me sirf 2 designs hain, to tray kabhi 3 nahi dikha sakti. Bound `m` statement me tha, par kisi sample ko uski zaroorat nahi padi. Ye khatarnaak kism ka galat solution hai: samples par green, hidden tests par WA.

**Galat mod 2: "1 jodo, par `m` se zyaada kabhi nahi".** Doosra contestant stock dekhta hai aur `min(d + 1, m)` likhta hai. Wo doosri condition bhool jaata hai: ek bangle hatana padta hai. `m = 9` ke saath `2 5 8 6` par ye 5 print karta hai. Par tray me sirf 4 bangles hain, aur har ek apne design ki akeli copy hai. Sample 1 ise pakad leta hai, to iski keemat sirf ek fail hua sample hai, penalty nahi.

**Galat mod 3: `d` ko set ke bajaye list se ginna.** Har bangle ke liye ab tak dekhe gaye saare designs dekho ki uska design pehle aaya ya nahi. Python me ye list `seen` ke saath `if x not in seen: seen.append(x)` hai; C++ ya Java me 2 nested loops. Ye sahi hai, par jab zyaadatar designs alag hon to `n · n / 2` steps tak lagta hai. 1.4 · 10^5 alag designs ki tray par ye lagbhag 10^10 steps hai: har language me TLE.

> **Note:** Jab formula me kai bounds hon, har bound ke liye ek test likho jisme wahi bound jawab tay kare. Yahan iska matlab 3 tests: 1 jahan `d + 1` jeete, 1 jahan `n` jeete, aur 1 jahan `m` jeete. 3 me se 2 samples me nahi hain.

**C++ details.** `n` `int` me fit hota hai, aur `m` zyaada se zyaada 10^9 hai, wo bhi fit hota hai. Phir bhi hum `m` aur designs `long long` me padhte hain, iski koi keemat nahi aur limit badle to bhi surakshit. `min({d + 1, (long long)n, m})` me teeno 3 arguments ka type same hona chahiye, warna compile nahi hota. `unique` sirf distinct values ko aage le aata hai, aur uska result minus `begin()` `d` hai.

**Java details.** `Math.min` 2 arguments leta hai, to use nest karo: `Math.min(d + 1, Math.min(n, m))`. Input fast reader se padho: 2 · 10^5 numbers tak. Agar set ke bajaye `int[]` sort karte ho, yaad rakho ki kuch judges par primitives par `Arrays.sort` ko khaas bane input se slow kiya ja sakta hai; `HashSet` ya `Integer` objects ka sort isse bachata hai.

**Python details.** `len(set(a))` hi poori ginti hai. Sab kuch `sys.stdin.buffer.read().split()` se padho aur end me ek baar print karo.

## Code likho

Type karne se pehle checklist:

- Kya `d` bina `m` size ke array ke gina gaya hai?
- Kya jawab teeno 3 bounds use karta hai: `d + 1`, `n` aur `m`?
- Kya set (ya sorted array) har tray ke liye naya banta hai?
- Kya har tray ki theek 1 line hai?

[[code-tabs]]

Har version sirf current tray ka `d` ginta hai, to 1 tray se agli tray me kuch nahi jaata. C++ me vector loop ke andar declare hota hai. Java me `HashSet` loop ke andar banta hai. Agar time bachane ke liye global set rakhte ho, to har tray ke liye use clear karna padega, aur ye bhoolna ek classic multi-test bug hai.

## Jaancho aur seekho

Chalo Python code ko sample 1 par dekhte hain.

[[visual:bangle-swap-dry-run]]

`3 1 3 3 7` ke liye set me 3 elements hain, to `d = 3`, aur `min(4, 5, 10) = 4`. `2 5 8 6` ke liye set me 4 elements hain, `d = n = 4`, aur formula 4 deta hai: bound `n` tay karta hai. `m = 1` ke saath tray `1` ke liye `d = 1`, aur bounds `n` aur `m` dono 1 dete hain.

Pehle 3 samples chalao. Phir upar wale note ke 3 bound tests:

- `m = 2` ke saath `1 2 1`: bound `m` tay karta hai. Jawab 2.
- `m = 7` ke saath `7 6 5 4 3`: bound `n` tay karta hai. Jawab 5.
- `m = 100` ke saath `50 50 50`: `d + 1` tay karta hai. Jawab 2.

Phir stress test: 8 tak ke `n` aur `m` wali bahut saari chhoti trays par brute force vs hamara solution. Chhota `m` zaroori hai: `m = 10^9` ke saath bound `m` kabhi nahi pahunchta, aur stress test kabhi galat mod 1 se nahi milta.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Time ke liye: sabse badi file me 2 · 10^5 numbers hain. C++ solution unhe lagbhag 0.02 seconds me sort karta hai. Python solution 1 set lagbhag 0.1 seconds me banata hai. Galat mod 3 wali list ginti limit ke andar khatam nahi hoti.

**Time complexity:** sorting ke saath O(n log n) har tray, ya hash set ke saath average O(n); set ke saath saari trays par O(sum of `n`).

**Space complexity:** 1 tray ke designs ke liye O(n).

Dilchasp baatein:

- **Pehle bounds.** Jawab 3 saaf bounds me sabse chhota tha. Bounds likhne se "swaps ke baare me socho" wali problem 1-line formula ban gayi.
- **Swap matlab hatana plus jodna.** Har aadhe ki apni condition hai: hatana muft hona chahiye (repeat), aur jodna naya hona chahiye (missing design).
- **Labels sizes nahi hain.** 10^9 tak ke design numbers bas naam hain. Unhe set ya sort se gino, value se index hone wale array se kabhi nahi.

Aam galtiyan:

- Bound `m` bhoolna (galat mod 1).
- Bound `n` bhoolna, bina repeat wala case (galat mod 2).
- `m = 10^9` ke liye `m + 1` size ka array: memory limit ya crash.
- `d` ko list ya 2 nested loops se ginna: TLE.
- Global set jo trays ke beech clear nahi hota.

Is set ke related problems: `run-length-check` (problem B2, isse theek pehle) aur `two-seat-boats` (problem B4, agla problem).

Interview follow-ups:

- **Agar `k` swaps tak allowed hon?** Har swap 1 extra copy ko 1 missing design me badal sakta hai. `n - d` extra copies aur `m - d` missing designs hain. To jawab `d + min(k, n - d, m - d)` hai, jo `min(d + k, n, m)` hai.
- **Agar naya design 1 se `m` tak ke saare designs se nahi, balki stock ke diye hue designs ki list se aana ho?** Tab condition "koi design missing hai" ban jaati hai "list ka koi design tray par nahi hai". Tray ko set me daalo aur list ko usse check karo.
- **Agar ye bhi print karna ho ki kaunsa bangle kis design se badlein?** Koi bhi design dhoondo jo 2 baar aata hai (design se uske pehle index tak ke map se) aur sabse chhota missing design (1, 2, 3, ... chalo jab tak koi design set me na ho; zyaada se zyaada `n + 1` steps).

Live contest me is problem ka penalty trap: galat mod 1. `min(d + 1, n)` se teeno 3 samples pass ho jaate hain, aur hidden tests me aisi trays hain jo chhote stock ka har design pehle se dikhati hain. Submit karne se pehle 1 tray test karo jahan `m` `n` se chhota ho aur har design use hua ho.

**Pehle har bound likho: jawab aksar sabse chhota bound hota hai, aur proof ye hai ki tum use hamesha pa sakte ho.**
