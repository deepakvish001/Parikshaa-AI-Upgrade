## Samasya

**Har reading `w` bits ka ek kachcha pattern `u` hai (`w` 8, 16 ya 32 hai). `u` ki two's complement wali signed value print karo, aur `w` bits tak rakhe `~u` ki value.**

```
Input:
4
8 200
8 127
16 65535
32 2147483648

Output:
-56 55
127 128
-1 0
-2147483648 2147483647
```

8 bits me `200` ka pattern `11001000` hai. Bit 7, sabse upar wala bit, 1 hai, to signed value `200 - 256 = -56` hai. 8 bits palatne par `00110111` milta hai, jo 55 hai. Baaki 3 lines bhi inhi 2 niyamon se chalti hain.

## Samasya samjho

Turant code par mat koodo. Kachcha pattern ek aam number jaisa dikhta hai, aur yahi jaal hai: wahi bits 2 alag values ka matlab de sakte hain. Pehle dono tarah ka padhna pakka karte hain.

Ek pattern me theek `w` bits hain, **0 (sabse neeche) se `w - 1` (sabse upar) tak gine hue**. **Unsigned** number ki tarah padho to bit `i` ki keemat `2^i` hai, to `11001000` = `128 + 64 + 8 = 200`. Yahi number `u` hume diya gaya hai.

Two's complement me **signed** number ki tarah padho to har bit ki keemat `2^i` hi rehti hai, **sirf sabse upar wale bit, bit `w - 1`, ki keemat `-2^(w - 1)` hai**. 8 bits ke liye wo upar wali keemat `-128` hai. To `11001000` = `-128 + 64 + 8 = -56`.

Ab 2 padhaai ko milao. Fark sirf upar wale bit me hai. Unsigned me wo `+2^(w - 1)` jodta hai; signed me `-2^(w - 1)`. Beech ka antar `2 · 2^(w - 1) = 2^w` hai. To:

- **Agar bit `w - 1` 0 hai**, dono padhaai same hain: signed value `u` hai.
- **Agar bit `w - 1` 1 hai**, signed value `u - 2^w` hai.

Task ka pehla aadha yahi hai, aur ise 1 aur case par check karna faydemand hai. `w = 8` ke saath `u = 255` saare ones hai. Unsigned me wo 255 hai. Uska upar wala bit 1 hai, to signed me `255 - 256 = -1`. Ye us niyam se milta hai jo sab seekhte hain: "saare ones -1 hote hain".

Doosra aadha `~u` hai, **bitwise NOT**: `w` bits me se har ek palat jaata hai. `11001000` banta hai `00110111`, jo 55 hai. Zaroori shabd hai **`w` bits**. Computer ka register 8 bits se chauda hota hai, aur `~` uske har bit ko palat deta hai. Hume sirf pattern ke `w` bits rakhne hain.

Statement ke zaroori hisse, bold me:

- **Har reading ke 2 numbers:** signed value, phir palti value unsigned `w`-bit number ki tarah.
- **Chaudai har line par badalti hai.** Wahi `u` `w = 8` par negative aur `w = 16` par positive ho sakta hai.
- **Palti value kabhi negative nahi hoti.** Use unsigned ki tarah padhte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
for each reading (w, u):
    s = signed value of u in w bits
    v = u with its w bits flipped
    print s v
```

Code abhi nahi pata, par input, output aur jo 2 formulas chahiye wo pata hain.

> **Note:** Interview me shuru karne se pehle poochho ki "bit 0" kaunsa hai. Yahan bit 0 sabse neeche wala bit hai, jiski keemat 1 hai. Kuch hardware sheets upar se ginti hain. Ek sawaal ek galat jawab bachata hai.

### Input ke baare me sawaal

- Kitni readings? **1 se 3 · 10^4 tak.**
- Kaunsi chaudai? **Sirf 8, 16 aur 32.**
- `u` kitna bada? **0 se `2^w - 1` tak,** yaani `w = 32` par 4294967295 tak.
- Kya wo `int` me aata hai? **Nahi.** 4294967295, `2^31 - 1 = 2147483647` se upar hai. `u` ko 64-bit type me padho: C++ me `long long`, Java me `long`.

### Output ke baare me sawaal

- Kya signed value negative ho sakti hai? **Haan,** jab bhi sign bit set ho. Sabse chhoti `-2^31 = -2147483648` hai.
- Kya palti value negative ho sakti hai? **Nahi.** Wo 0 aur `2^w - 1` ke beech hai.
- Kya output unique hai? **Haan.** Har pattern ki dono tarah ki theek 1 value hai.

Chhote sawaal, par 1 jawab code badal deta hai: `u` 32-bit `int` me nahi aata, aur `2^32` bhi nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar ki 4 readings → `-56 55`, `127 128`, `-1 0`, `-2147483648 2147483647`.

**Kyun ye example?** Isme ek negative 8-bit value hai, sign ki seema ke theek neeche ek positive 8-bit value hai, ek saare-ones wali 16-bit value hai, aur sabse negative 32-bit value hai. Ye har chaudai aur sign bit ke dono taraf ko chhoota hai, aur har line itni chhoti hai ki haath se check ho jaaye.

**Example 2:** `8 0`, `8 128`, `32 4294967295` → `0 255`, `-128 127`, `-1 0`.

**Kyun ye example?** 128 me **sirf** sign bit set hai. Ye sabse negative 8-bit number hai, `-128`. `u > 128` wala sign test theek isi pattern ko chhod deta hai. Aur `4294967295` 32 ones hai: ye har us hal ko todta hai jo `u` ya `2^32` ko 32-bit `int` me rakhta hai.

**Example 3:** `8 255`, `16 255`, `32 255` → `-1 0`, `255 65280`, `255 4294967040`.

**Kyun ye example?** Ek hi number 255 3 alag jawab deta hai. 8 bits me wo saare ones hai, -1. 16 bits me wo `0000000011111111` hai: sign bit 0 hai, to wo 255 hai, aur palatne par upar ke 8 zeros ones ban jaate hain, `65535 - 255 = 65280`. Ye wahi case hai jo dikhata hai ki chaudai har formula ka hissa kyun honi chahiye.

Chalo pehli reading, `w = 8, u = 200`, par bit 0 se shuru karte hain aur bits haath se likhte hain:

- bit 0: `200 % 2 = 0`, phir `200 / 2 = 100`.
- bit 1: `100 % 2 = 0`, phir 50.
- bit 2: `50 % 2 = 0`, phir 25.
- bit 3: `25 % 2 = 1`, phir 12.
- bit 4: `12 % 2 = 0`, phir 6.
- bit 5: `6 % 2 = 0`, phir 3.
- bit 6: `3 % 2 = 1`, phir 1.
- bit 7: `1 % 2 = 1`, phir 0.

To bit 7 se 0 tak bits `11001000` hain. Signed value 1 wale bits ki keemat jodti hai, bit 7 ko `-128` gin kar: `-128 + 64 + 8 = -56`. Palte pattern me ones wahan hain jahan `u` me zeros the, bits 0, 1, 2, 4 aur 5: `1 + 2 + 4 + 16 + 32 = 55`. Yahi shabdon me brute force hai.

Observations:

- **Sign sirf 1 bit tay karta hai:** bit `w - 1`. Baaki bits ki keemat dono padhaai me same hai.
- **Negative value = unsigned value minus `2^w`.** Upar wala bit `+2^(w - 1)` se `-2^(w - 1)` par jaata hai, yaani `2^w` ka badlaav.
- **`w` bits palatna `(2^w - 1) - u` ke barabar hai.** `w` ones ka mask minus `u` har 1 ko 0 aur har 0 ko 1 banata hai, bina udhaar ke, kyunki mask ka har bit 1 hai.
- **Palatna `u XOR mask` bhi hai,** jahan `mask = 2^w - 1`. 1 se XOR bit palatta hai, 0 se XOR use rakhta hai, to `w` ones se XOR theek `w` bits palatta hai aur unke upar kuch nahi.

### Brute force

Seedha tareeka definitions ko bit-bit chalta hai.

```
for each reading (w, u):
    bits = the w bits of u, bit 0 first (repeat: bit = u % 2, u = u / 2)
    s = 0
    for i = 0 to w - 1:
        weight = 2^i, but -2^i when i = w - 1
        s = s + bits[i] * weight
    v = 0
    for i = 0 to w - 1:
        v = v + (1 - bits[i]) * 2^i
    print s, v
```

Ye saaf sahi hai, kyunki ye two's complement aur NOT ki definition hi hai, loop ki shakal me.

Kya ye bahut dheema hai? Har reading par lagbhag `3w` kadam, `w = 32` par zyada se zyada 96, to kul lagbhag `3 · 10^4 · 96 ≈ 3 · 10^6` kadam. Ye har bhasha me kaafi tez hai. To yahan brute force dheema nahi; bas lamba hai, aur har extra line bug ki ek jagah hai. Ise hum checker ki tarah rakhte hain, `brute.py`, aur badle me 2 chhote formulas dhoondhte hain.

> **Note:** Har brute force bahut dheema nahi hota. Kabhi bits par seedha loop theek hota hai, aur behtar idea ka faayda chhota aur surakshit code hai, speed nahi. Interview me ye imaandari se kaho: "ye har query O(w) hai, jo theek hai, par ek O(1) formula hai."

### Optimal

Dono formulas hum observations me pa chuke hain. Chalo unhe bit operations me badalte hain.

**Sign bit.** `u` ka bit `i` check karne ke liye `u` ko `i` jagah right shift karo aur sabse neeche wala bit dekho: `(u >> i) & 1`. Sign bit ke liye `i = w - 1`:

```
sign = (u >> (w - 1)) & 1
```

`u = 200, w = 8` ke liye: `200 >> 7` 1 hai (sirf bit 7 bachta hai), aur `1 & 1 = 1`. Set. `u = 127` ke liye: `127 >> 7` 0 hai. Khaali.

**Signed value.**

```
s = u - 2^w   if sign is 1
s = u         if sign is 0
```

**Palti value.** `w` ones ka mask banao, `full = 2^w - 1`, aur XOR karo:

```
full = (1 << w) - 1
v = u ^ full
```

`w = 8` ke liye `full = 255 = 11111111`, aur `200 ^ 255 = 55`.

Chalo Example 1 ko formulas se chalate hain:

- `8 200`: `full = 255`; `200 >> 7 = 1`, set; `s = 200 - 256 = -56`; `v = 200 ^ 255 = 55`.
- `8 127`: `127 >> 7 = 0`, khaali; `s = 127`; `v = 127 ^ 255 = 128`.
- `16 65535`: `full = 65535`; `65535 >> 15 = 1`, set; `s = 65535 - 65536 = -1`; `v = 0`.
- `32 2147483648`: `full = 4294967295`; `2147483648 >> 31 = 1`, set; `s = 2147483648 - 4294967296 = -2147483648`; `v = 2147483647`.

Expected output wali wahi 4 lines.

**Ye sahi kyun hai?** Two's complement bit `w - 1` ko `-2^(w - 1)` aur baaki har bit ko `2^i` ki keemat deta hai. Unsigned har bit ko `2^i` deta hai. To 2 padhaai me theek `2^w` ka fark tab hai jab bit `w - 1` 1 ho, warna dono barabar. Yahi hamara `s` hai. `v` ke liye, 1 se XOR bit palatta hai aur 0 se XOR rakhta hai; `full` me bits `0..w - 1` me 1 aur upar 0 hain, to `u ^ full` pattern ke theek `w` bits palatta hai aur unke upar ke zeros rehne deta hai. Yahi `w` bits me `~u` hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: `~u` seedha use karo.** Ye NOT operator hai, to jawab jaisa lagta hai. **Lekin ye galat jawab hai!** C++ me `long long u = 200` ke saath `~u` saare 64 bits palatta hai, aur nateeja `-201` hai. Python me bhi `~200` `-201` hai, kyunki Python number ko aise maanta hai jaise uske aage anant zeros hon, aur `~` un sabko ones bana deta hai. Seekh: `~` poora machine word palatta hai. Jab pattern word se patla ho, to mask se palto, `u ^ full`, ya `~u & full` rakho.

**Galat raasta 2: sign bhool jao.** `u` ko signed value ki tarah print karna `8 127` par chalta hai aur `8 200` par fail hota hai. Ye sabse natural galti hai, kyunki input pehle se number "jaisa dikhta" hai.

**Galat raasta 3: sign test `u > 2^(w - 1)`.** Negative patterns `2^(w - 1)` se `2^w - 1` tak hain. Unme pehla, khud `2^(w - 1)`, sirf sign bit wala hai aur sabse negative value hai: 8 bits me 128 ka matlab -128. `>=` ki jagah `>` ke saath ye 128 print karta hai. Bit ko `(u >> (w - 1)) & 1` se test karna comparison aur off-by-one dono se bachata hai.

**Galat raasta 4: `w = 32` par int shift.** Ye achhe se chhupta hai, kyunki 8-bit aur 16-bit readings pass ho jaati hain. C++ me `int` 1 ke saath `1 << 32` **undefined behaviour** hai: shift count type ki chaudai, 32, se kam hona chahiye. Kai machines par ye 1 deta hai, kyunki CPU count ke sirf neeche ke 5 bits rakhta hai, par compiler maan sakta hai ki aisa kabhi nahi hota aur kuch bhi bana sakta hai. Java me niyam tay hai: `int` shift count ke sirf neeche ke 5 bits use karta hai, to `1 << 32` = `1 << 0 = 1`, aur `1 << 31` = `-2147483648`. Tab `full = (1 << 32) - 1 = 0`, aur palat `u` ko bina badle print karti hai. Ilaaj 64-bit literal hai:

- C++: `1LL << w`, ek `long long` 1, taaki shift 64 bits me ho.
- Java: `1L << w`, ek `long` 1, usi wajah se. `long` shift ke liye Java count ke neeche ke 6 bits use karta hai, to 63 tak ke counts chalte hain.

**C++: 64-bit values, sign bit, aur `w` ones ka mask.**

```cpp
int w;
long long u;
cin >> w >> u;
long long full = (1LL << w) - 1;
long long s;
if ((u >> (w - 1)) & 1) {
    s = u - (1LL << w);
} else {
    s = u;
}
long long v = u ^ full;
cout << s << ' ' << v << '\n';
```

`u` zyada se zyada `2^32 - 1` hai, to `u >> 31` 0 ya 1 hai, aur `u - 2^32` kam se kam `-2^32` hai. Sab kuch `long long` me aaraam se aata hai.

**Java: wahi `long` aur `1L` ke saath.**

```java
int w = in.nextInt();
long u = in.nextLong();
long full = (1L << w) - 1;
long s;
if (((u >> (w - 1)) & 1) == 1) {
    s = u - (1L << w);
} else {
    s = u;
}
long v = u ^ full;
out.append(s).append(' ').append(v).append('\n');
```

Java ko `== 1` chahiye kyunki `if` ek `boolean` leta hai, number nahi. Yahan `u` kabhi negative nahi, to `>>` aur `>>>` same nateeja dete hain; hum `>>` use karte hain.

C++ aur Java me ek doosra saaf tareeka bhi hai: **casts**. C++ me `(int8_t)u`, `(int16_t)u` aur `(int32_t)u` neeche ke bits ko signed value ki tarah padhte hain (C++20 se tay, aur usse pehle bhi har aam compiler aise hi karta tha). Java me `(byte)`, `(short)` aur `(int)` casts yahi karte hain. Ye chhota hai, par idea chhupa deta hai, aur har chaudai ke liye alag cast chahiye. Formula `u - 2^w` har chaudai par chalta hai, isliye hum pehle wahi sikhaate hain.

## Code likho

Agar formulas saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `u` 64-bit type me padha gaya, kyunki wo 4294967295 ho sakta hai?
- Kya `2^w` `1LL << w` (C++) ya `1L << w` (Java) se bana, kabhi `int` 1 se nahi?
- Kya sign bit `w - 1` hai, `w` nahi?
- Kya sign test khud pattern `2^(w - 1)` ko shaamil karta hai?
- Kya palat `w` ones ke mask se hui, khaali `~u` se nahi?
- Kya 2 numbers sahi kram me print hue, pehle signed value?

[[code-tabs]]

Saare 5 programs wahi 2 formulas use karte hain. C++, Java aur C 64 bits me `1LL` ya `1L` shift ke saath kaam karte hain. Python ki koi fixed chaudai nahi, to wahan `1 << 32` theek hai, par uska `~` anant wala hai, isliye wo bhi XOR mask use karta hai. JavaScript alag hai: uske bit operators 32-bit signed numbers par chalte hain, to `u >> 31` 4294967295 ko -1 maanega aur `1 << 32` 1 deta hai. JavaScript program iski jagah seedha hisaab use karta hai (`2 ** w`, `u >= half`, `size - 1 - u`), jo 2^53 se neeche ke numbers ke liye exact hai. Java aur C++ poora output 1 buffer me banate hain, kyunki 3 · 10^4 alag prints dheeme honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain ki sign bit har line kaise tay karta hai.

[[visual:signed-dry-run]]

Pehli reading ka sign bit set hai aur wo 256 khota hai. Doosri ka khaali hai aur wo waisi hi rehti hai. 16-bit saare-ones pattern -1 banta hai, aur sirf bit 31 wala 32-bit pattern sabse negative 32-bit value banta hai. Har palat mask ke saath 1 XOR hai.

**Time complexity:** O(q). Har reading fixed ginti ke operations leti hai: 1 shift aur test, zyada se zyada 1 ghataav, 1 XOR. Brute force O(q · w) hai, zyada se zyada 32 guna kaam, jo yahan bhi theek hai.

**Space complexity:** output buffer ke alawa O(1).

Dilchasp observations:

- **Bits nahi badalte; sirf unka matlab badalta hai.** Signed aur unsigned ek hi pattern ki 2 padhaai hain, aur fark sirf upar wale bit ki keemat me hai.
- **"Negative" ka matlab "unsigned minus `2^w`".** Wo 1 ghataav hi poora two's complement hai.
- **`~` poora word palatta hai.** Patle pattern ke liye `w` ones ke mask se XOR karo.
- **C++ aur Java me `1 << 32` jaal hai.** Jab bhi shift count 31 ya usse zyada ho sakta hai, `1LL` ya `1L` use karo.
- **`2^(w - 1)` seema wala pattern hai.** Ye sabse negative value hai, aur `>` test ko todne wala pehla.

Humne ise kaise test kiya:

- Brute force, bit ki keemat ek-ek jod kar, har chhote test ko check karta hai.
- Sirf sign bit wale tests (128, 32768, 2147483648) `u > half` pakadte hain.
- `w = 32` wale bahut se tests har `int` shift pakadte hain.
- Jahan wahi `u` 3 chaudai ke saath aata hai, wo tests `w` ko nazarandaaz karne wala code pakadte hain.
- Negative patterns se bhare tests bhoole hue sign ko pakadte hain.
- Sabse lamba output, `-2147483648 2147483647` ki 3 · 10^4 lines, tez printing check karta hai.

Aam galtiyan:

- `u` ko signed value ki tarah print karna.
- Bina mask ke `~u` use karna, jo negative "palat" print karta hai.
- `w = 32` par `int` 1 ke saath `1 << w` likhna.
- Bit `w - 1` ki jagah bit `w` test karna.
- `u` ko `int` me padhna, jo 2147483647 ke upar overflow hota hai.
- JavaScript me 32-bit signed value par `>>` use karna.

Is chapter ke related problems: `lamp-row-toggle` (masks se single bits set, clear aur flip karna), `highest-bit-of-ids` (64-bit value ka sabse upar set bit dhoondhna), `swap-neighbour-bits` (32 bits par masks aur unsigned shifts), aur `mirror-32-bit-code` (pattern ke saare 32 bits ulatna).

Interview follow-ups:

- **Signed value `s` se wapas pattern kaise banaoge?** Agar `s < 0`, to pattern `s + 2^w` hai; warna `s`. C++ aur Java me `s & full` yahi 1 kadam me karta hai, kyunki negative `s` ke 64-bit roop me neeche ke `w` bits pehle se sahi hain.
- **`w` bits me `-u` kya hai?** Two's complement me `-u = ~u + 1`. To palti value plus 1 (aur `w` bits tak rakhi) `-s` ka pattern hai. Aazmao: `55 + 1 = 56`, aur `-(-56) = 56`.
- **Agar `w` 1 se 63 tak kuch bhi ho sakta to?** Wahi formulas chalte hain, jab tak `1LL << w` `2^63` se neeche rahe. `w = 64` ke liye unsigned 64-bit type chahiye, kyunki `2^64` `long long` me nahi aata.
- **Sign extension kaise kaam karta hai?** 8-bit signed value ko 32 bits me copy karne par naye upar ke bits sign bit ki copies se bharte hain. Yahi `s & 0xFFFFFFFF` dikhata hai: -56 banta hai 4294967240, ek 32-bit pattern jiske upar ke 24 bits saare ones hain.
- **Computer two's complement kyun use karte hain?** Kyunki tab signed numbers jodna wahi circuit hai jo unsigned jodna; sirf padhaai badalti hai.

**Revision card:** sign bit `(u >> (w - 1)) & 1`; set ho to signed value `u - 2^w`, warna `u`; palat `u ^ ((1 << w) - 1)`; `2^w` ko `1LL << w` / `1L << w` se banao; har reading O(1).

**Bits sirf bits hain: matlab upar wale bit ki keemat aur rakhi gayi chaudai me rehta hai, to shift likhne se pehle dono zor se bolo.**
