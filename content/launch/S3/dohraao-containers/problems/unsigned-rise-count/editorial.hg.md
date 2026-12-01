## Samasya

**`q` sheets hain, aur sheet `j` me `k` readings `a[0], …, a[k-1]` hain, jahan `k` 0 ho sakta hai. Har sheet ke liye print karo ki kitni positions `i` par `a[i] < a[i+1]` hai: same sheet par kitni readings apne theek pehle wali reading se badi hain.**

```
Input:
4
5 3 7 7 2 9
0
1 42
3 1 2 3

Output:
2
0
0
2
```

Pehli sheet par 3 → 7 rise hai, 7 → 7 nahi (barabar bada nahi hai), 7 → 2 fall hai, aur 2 → 9 rise hai: 2 rises. Doosri sheet khaali hai aur teesri me 1 reading hai, to kisi me bhi padosiyon ka koi pair nahi. Aakhri sheet 2 baar rise karti hai.

## Samasya samjho

Ye ek revision problem hai, aur task jaan-boojhkar chhota hai. Kaam idea me nahi hai. Kaam 2 chhoti details me hai jo asli programs ko crash karti hain ya chupchaap tod deti hain: 0 readings wali sheets, aur shabd "bada".

> **Note:** Padosiyon ke pairs par loop `k - 1` baar chalta hai. Jab `k` 0 hai, to normal maths me `k - 1` -1 hai. C++ me `v.size()` `size_t` type ka **unsigned** number hai, aur khaali vector ke liye `v.size() - 1` -1 nahi hai. Wo ghoom kar sabse bada `size_t` ban jaata hai, lagbhag 1.8 · 10^19.

Statement ko tod kar dekho:

- **Sheet** 1 line hai: pehle `k`, phir `k` readings. Sirf `0` wali line khaali sheet hai.
- **Rise** wo position `i` hai jahan agli reading strictly badi hai: `a[i] < a[i+1]`. Barabar readings rise nahi hain.
- **Pairs kabhi sheets ke paar nahi jaate.** 1 sheet ki aakhri reading agli sheet ki pehli reading se compare nahi hoti.
- **Jawab** 0 ya 1 reading wali sheet ke liye 0 hai, kyunki usme koi pair hi nahi.

Hal ka dhaancha:

```
for each sheet:
    read k and the k readings
    rises = number of i from 0 to k-2 with a[i] < a[i+1]
    print rises
```

### Input ke sawaal

- Kitni sheets? **1 se 10^5.**
- Kul kitni readings? **Saari sheets milaakar zyada se zyada 10^5.** Ek sheet me saari ho sakti hain, ya har sheet khaali ho sakti hai.
- Readings kitni badi? **0 se 10^9.** Ye 32-bit `int` me aa jaati hain. Hum inhe sirf compare karte hain, to koi sum nahi jo overflow ho.

### Output ke sawaal

- Theek `q` lines, har sheet ke liye 1, order me. Har ek 0 se `k - 1` tak ka number hai, ya khaali sheet ke liye 0.

## Hal tak pahuncho

Chalo kuch sheets haath se karte hain.

**Example 1:** upar wala sample → `2`, `0`, `0`, `2`.

**Kyun ye example?** Isme barabar readings ka ek pair hai (7 aur 7), ek khaali sheet hai aur 1 reading wali ek sheet. Inme se har ek alag galat program ko todta hai, jaise hum dekhenge.

**Example 2:** sheets `5 5` aur `4 1` → `0`, `0`.

**Kyun ye example?** Koi sheet rise nahi karti: pehli waisi hi rehti hai aur doosri girti hai. Jo program `<=` ginta hai, wo pehli sheet ke liye 1 print karta hai.

**Example 3:** 1 sheet `10 20 30 40 50 60` → `5`.

**Kyun ye example?** Ye har kadam par rise karti hai, to jawab 6 readings ke liye sabse bada mumkin hai, `k - 1 = 5`. Ye check karta hai ki loop 1 pair pehle nahi rukta.

**Example 4:** sheets `0` aur `2 8 9` → `0`, `1`.

**Kyun ye example?** Khaali sheet pehle aati hai. `size() - 1` loop wala program line 1 par hi mar jaata hai, kuch bhi print karne se pehle, to aasaan doosri sheet ko bhi jawab nahi milta. Ye ye bhi dikhata hai ki khaali sheet agli sheet ke padhne ka tareeka nahi badal sakti: `k = 0` ka matlab hai ki theek agla number agli sheet ka `k` hai.

Hamare haathon ne kya kiya? Har sheet ke liye hum left se right chale, aur har reading par uske theek pehle wali reading ko peeche mud kar dekha. Hume kabhi door-door ki 2 readings nahi chahiye thi, aur humne kabhi doosri sheet nahi dekhi.

Observations:

- Har reading sirf same sheet par apne left padosi se compare hoti hai.
- To hume sheet store karne ki bhi zaroorat nahi. Padhte waqt hum sirf pichhli reading rakh sakte hain.
- `k` readings wali sheet me `k ≥ 1` hone par `k - 1` pairs hain, aur `k = 0` hone par 0 pairs. Formula `k - 1` `k = 0` ke liye galat hai, to code ko us par aankh band karke bharosa nahi karna chahiye.

### Kaunsa auzaar aur kyun

Is baar choice ye hai ki kitna store karna hai. Chalo 3 tareeke compare karte hain, memory aur loop kitna risky hai, isse.

| Way | memory | loop | risk |
|---|---|---|---|
| a new `vector` / array for each sheet | O(k) | over `i` with `i + 1 < size` | the `size() - 1` trap |
| 1 long array of all readings, with start positions | O(total) | from the start of a sheet to its end | crossing into the next sheet |
| no container, only the previous reading | O(1) | 1 compare per reading | none, if the first reading is handled |

Saare 3 time me O(total) hain. Pehla tareeka asli code me sabse aam hai, to main references wahi use karte hain aur safe loop sikhaate hain. C reference teesra tareeka use karta hai: wo sirf `prev` rakhta hai aur har nayi reading ko usse compare karta hai. Doosra tareeka bhi kaam karta hai, par uski seemaayein galat karna aasaan hai.

### Brute force

Sabse saada sahi program Python me `zip` se padosiyon ka har pair banata hai:

```
for each sheet a:
    rises = number of (x, y) in zip(a, a[1:]) with x < y
```

`zip(a, a[1:])` chhoti list par ruk jaata hai, to khaali sheet ya 1 wali sheet ke liye koi pair nahi banata. Isme index ka koi hisaab nahi, to galat hone ko kuch nahi. Ye pehle se har sheet par O(k) hai, to yahan "brute force" dheema nahi hai. Ye hamara checker isliye hai ki ise galat karna sabse mushkil hai, isliye nahi ki ise likhna aasaan hai.

### Optimal

Optimal program wahi O(total) loop hai, har language me dhyaan se likha hua. Saara khatra C++ me hai. Ye raha lalchaane wala version:

```cpp
for (size_t i = 0; i < a.size() - 1; i++)
    if (a[i] < a[i + 1]) rises++;
```

Ye perfect dikhta hai, aur Example 1 ki pehli sheet par 2 print karta hai, jo sahi hai. Phir khaali sheet aati hai. `a.size()` 0 hai, aur `a.size() - 1` `size_t` me compute hota hai, jisme negative numbers nahi hote. To 0 - 1 ghoom kar 18446744073709551615 ban jaata hai. Condition `0 < 18446744073709551615` true hai, aur loop bina elements wale vector se `a[0]` padhta hai. **Lekin ye crash hota hai!** Hamari machine par program usi pal segmentation fault se mar jaata hai aur kuch bhi print nahi karta. Kisi aur din, kisi aur vector ke saath, wo garbage memory padh kar ek bahut badi ginti print kar sakta hai. Dono hi tarah, khaali sheet ka jawab bas 0 hona chahiye.

"Crash ya garbage" kyun? Naya `vector<int> a(0)` koi memory nahi rakhta, to uska data pointer aksar null hota hai, aur `a[0]` padhna address 0 ko chhoota hai. Operating system program ko turant rok deta hai. Par agar program 1 vector dobara use kare aur sheets ke beech `a.clear()` bulaaye, to purani memory wahin rehti hai. Tab `a[0]`, `a[1]` vagairah purani readings aur unke baad jo bhi pada hai wo padhte hain, loop chalta hi rehta hai, aur program ya to baad me crash hota hai ya aise rises ginta hai jo hain hi nahi. Undefined behaviour ka matlab theek yahi hai: result kismat par nirbhar hai, tumhare code par nahi. Jis test me sanyog se koi khaali sheet nahi, wo pass ho jaata hai, isliye ye bug asli code me lambe samay tak bacha rehta hai.

Agar `i` `int` ho, tab bhi yahi hota hai. `i < a.size() - 1` me C++ compare karne se pehle `i` ko `size_t` me badalta hai, to wrap-around ab bhi hai. Tumhara compiler `-Wall` ke saath iski warning deta hai ("comparison of integer expressions of different signedness"), jo warnings on karke compile karne ki ek achhi wajah hai.

> **Note:** C++ me loop condition me `size()` se kabhi ghatao mat. `i < a.size() - 1` ki jagah `i + 1 < a.size()` likho. Left side me jodna hamesha safe hai, kyunki asli sizes ke liye `i + 1` kabhi wrap nahi hota. Ek aur safe tareeka pehle cast karna hai: `(long long)a.size() - 1`.

Ab safe loop ko sahi saabit karte hain. Loop `for (i = 0; i + 1 < k; i++)` theek un `i` par jaata hai jinke liye `0 ≤ i ≤ k - 2`. `k ≥ 2` ke liye ye sheet ke saare `k - 1` pairs `(i, i + 1)` hain, aur `if` unme se rises ginta hai. `k = 0` ya `k = 1` ke liye condition `i + 1 < k` turant false hai, to ginti 0 rehti hai, jo bina pairs wali sheet ka sahi jawab hai.

Java ka kya? Array ka `length` aur list ka `size()` saade signed `int` hain. Khaali array ke liye `a.length - 1` -1 hai, aur `i < -1` turant false hai. To Java loop `for (int i = 0; i < a.length - 1; i++)` **safe** hai, aur Java reference ise jaan-boojhkar use karta hai. Java me bas unsigned size hota hi nahi. Python me bhi yahi sach hai, jahan `k = 0` ke liye `range(k - 1)` khaali hai, aur JavaScript me bhi.

> **Note:** "Java me safe" ka matlab "har jagah safe" nahi. Agar tum Java loop ko line by line C++ me translate karo, to `a.length - 1` `a.size() - 1` ban jaata hai, aur bug aa jaata hai. Jab code languages ke beech le jaao, to size se har subtraction check karo.

Doosri lalchaane wali galti comparison me hai. Student padhta hai "price badha" aur `a[i] <= a[i + 1]` likhta hai, shayad soch kar ki "neeche nahi" ka matlab "upar" hai. Example 1 par tab pair 7, 7 gina jaata hai, aur pehli sheet 2 ki jagah 3 deti hai. Example 2 par sheet `5 5` 0 ki jagah 1 deti hai. "Bada" ka matlab strictly bada hai: `<`.

Teesri galti ek smart idea ko bura karne se aati hai. Student har reading 1 lambe array me padhta hai, yaad rakhta hai ki har sheet kahan shuru hoti hai, aur phir har sheet ko uski shuruaat se ginta hai. Agar kisi sheet ka loop 1 kadam zyada chale, to wo us sheet ki aakhri reading ko agli sheet ki pehli reading se compare karta hai. Example 1 par pehli sheet 9 par khatam hoti hai aur teesri sheet 42 se shuru hoti hai, jabki khaali doosri sheet beech me koi reading nahi jodti. To 9 < 42 gina jaata hai, aur pehli sheet ko 3 milta hai. Sheet ki seema data ka hissa hai, to flat array ko theek wahin rukna chahiye.

> **Note:** Jab saari readings ek saath chahiye, tab start positions wala flat array achhi trick hai, par tab har loop ko agli sheet ki shuruaat ko apna end banana chahiye, `<` ke saath, `<=` ke saath nahi. Is problem me hume saari readings ek saath nahi chahiye, to har sheet ke liye naya vector, ya koi container hi nahi, zyada simple hai.

Ab 2 main languages detail me.

**C++:** `k` padho, `vector<int> a(k)` banao aur readings usme padho. Size 0 ka `vector` theek hai aur koi memory nahi rakhta. Phir `size_t i = 0; i + 1 < a.size(); i++` se loop karo. Jawab 1 `string` me jama karo aur ek baar print karo. 10^5 sheets tak, `ios::sync_with_stdio(false)` ke baad `cin` se padhna kaafi tez hai.

**Java:** `DataInputStream` par chhote haath se likhe reader se padho, kyunki 10^5 numbers ke liye `Scanner` dheema hai. `int[] a = new int[k]` banao; length 0 ka array legal hai. Loop `for (int i = 0; i < a.length - 1; i++)` safe hai kyunki `a` khaali hone par `a.length - 1` signed -1 hai. Jawab `StringBuilder` me jama karo.

**Python** saare tokens ek saath padhta hai aur `range(k - 1)` use karta hai, jo `k = 0` aur `k = 1` ke liye khaali hai. **JavaScript** saade numbers par `i + 1 < k` use karta hai. **C** sirf pichhli reading rakhta hai aur rise tab ginta hai jab `i > 0` aur `prev < v`.

## Code likho

Pehle sanity checks:

- Kya 0 readings wali sheet 0 print karti hai, bina crash ke aur bina sheet ke bahar padhe?
- Kya 1 reading wali sheet 0 print karti hai?
- Kya comparison strict hai, `<`, taaki barabar padosi na gine jaayein?
- Kya har sheet ke liye ginti phir se 0 se shuru hoti hai, aur kya koi pair 2 sheets ke paar nahi jaata?
- Kya saara output 1 string me jama hokar ek baar print hota hai?

[[code-tabs]]

C++ aur Java programs ka dhaancha same hai: har sheet ke liye `k` aur readings ek naye container me padho, safe loop se rises gino, aur ginti output me jodo. Asli farak sirf loop condition me hai. C++ `i + 1 < a.size()` use karta hai, kyunki `size()` unsigned hai. Java `i < a.length - 1` use kar sakta hai, kyunki `length` signed hai. Python version har ginti list `out` me jodta hai, jo end me jud kar print hoti hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har rise aur har jawab dekhte hain.

[[visual:unsigned-rise-count-dry-run]]

Pehli sheet par 3 < 7 pehla rise hai. 7 < 7 false hai, aur 7 < 2 false hai. 2 < 9 doosra rise hai, to jawab 2 hai. Doosri sheet me `k = 0` hai: `range(-1)` khaali hai, koi pair nahi dekha jaata, aur jawab 0 hai. Teesri sheet me 1 reading hai, to phir koi pair nahi, aur jawab 0 hai. Aakhri sheet par 1 < 2 aur 2 < 3 dono rises hain, to jawab 2 hai.

**Time complexity:** O(q + total): har sheet shuru karne me O(1) aur har reading par O(1).

**Space complexity:** har sheet ke vector ke saath sabse badi sheet ke liye O(k), ya "pichhli reading" wale tareeke se output ke alawa O(1).

Dilchasp observations:

- **C++ me container ka size unsigned hai.** `size() - 1`, `size() - k` aur `a.size() - b.size()` sab 0 se neeche jaane ki jagah ghoom jaate hain.
- **Right me ghatane ki jagah left me jodo.** Maths me `i + 1 < n` aur `i < n - 1` ka matlab same hai, par jab `n` unsigned 0 ho, to sirf pehla safe hai.
- **Kabhi-kabhi sabse achha container koi nahi hota.** Har reading ko sirf apna left padosi chahiye, to 1 variable kaafi hai.
- **Edge sizes ke apne tests hone chahiye.** Sizes 0 aur 1 par `k - 1` jaise formulas asliyat se match karna band kar dete hain, to inhe jaan-boojhkar, har baar test karo.

Humne kaise test kiya:

- Brute force ne, jo `zip` use karta hai aur index ka koi hisaab nahi, har chhota test check kiya.
- Lagbhag har test me khaali sheets hain, aur 1 test me 8 · 10^4 sheets hain jinme se lagbhag aadhi khaali, to `size() - 1` loop jaldi khaali sheet se milta hai aur crash hota hai.
- 1 se 3 tak ki readings wale tests me bahut barabar padosi hain, jo `<=` ko pakadta hai.
- Jin tests me har sheet rise karti hai, aur sheets ke beech ki seemaayein bhi rise karti hain, wo agli sheet me ghusne wale loop ko pakadte hain.
- 0 ya 1 reading wali 10^5 sheets wale tests check karte hain ki har jawab 0 hai.
- Hamara judge crash se maare gaye C++ program ko runtime error batata hai, to `size() - 1` wala program RE ke roop me likha hai. Agar wahi bug crash ki jagah purani memory padhta, to galat ginti print karta aur WA milta.

Aam galtiyan:

- C++ me `i < v.size() - 1` likhna.
- `<` ki jagah `<=` ginna.
- Pairs ko 1 sheet se agli me jaane dena.
- Har nayi sheet ke liye ginti 0 par reset karna bhool jaana.

Is chapter ke related problems: `remove-index-or-value` (ek aur jagah jahan same dikhne wale call par Java aur C++ alag behave karte hain) aur `ledger-window-sum` (ek aur jagah jahan range ke kinare par dhyaan chahiye: sabse purani entry theek sahi waqt par niklani hai).

Interview follow-ups:

- **Agar lagataar rises ki sabse lambi run chahiye to?** Current run ki lambai rakho: rise par 1 jodo, warna 0 par reset karo, aur sabse badi value yaad rakho. Ye ab bhi O(1) memory ke saath 1 pass hai.
- **Agar falls aur flat steps bhi ginne hon to?** Same loop 3 counters ke saath use karo, 1 `<` ke liye, 1 `>` ke liye aur 1 `==` ke liye. `k ≥ 1` ke liye unka sum hamesha `k - 1` hai, jo tumhare code ka achha check hai.
- **Agar readings 1 stream me aayein aur sheet ek marker value par khatam ho to?** Tab "pichhli reading" wala tareeka aur bhi achha baithta hai: har marker par `prev` aur ginti reset karo, aur sheet khatam hone par print karo.

**Revision card:** har sheet ke andar `a[i] < a[i+1]` gino. C++ me `for (size_t i = 0; i + 1 < a.size(); i++)` likho, kabhi `i < a.size() - 1` nahi: khaali vector ke liye wo lagbhag 1.8 · 10^19 par ghoom jaata hai aur vector ke bahar padhta hai (crash: RE). Java me `a.length - 1` signed -1 hai, to wo loop safe hai. `<=` ginna WA hai, aur pair ko 2 sheets ke paar jaane dena WA hai.

**Unsigned size se kabhi ghatao mat: `i + 1 < n` likho, aur khaali sheet bas 0 hai.**
