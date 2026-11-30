## Samasya

**Ek chai stall ne `c` cup becha, har cup `p` rupaye ka (0 ≤ c ≤ 10^5, 1 ≤ p ≤ 100). Cash box din ki shuruaat me `s` rupaye se shuru hua (0 ≤ s ≤ 10^6). Din ki sales aur ant ka cash ek line me chhapo.**

```text
Input:  120 12 500
Output: 1440 1940
```

Ye ek revision problem hai. Isme is module ke sirf 2 tools chahiye: ek multiplication aur ek addition. Asli skill hai story ko dhyaan se padhna, usme maange gaye 2 jawab dhoondhna, aur unhe bilkul sahi shape me chhapna.

## Samasya samjho

Chalo is chapter ke 3 sawaal paper par answer karte hain: input, process, output.

**Input.** Ek line me 3 poore numbers, `c p s`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya `c` 0 ho sakta hai? **Haan.** Baarish wale din ek bhi cup nahi bikta. Tab sales 0 hai.
- Kya `p` 0 ho sakta hai? **Nahi.** Ek cup kam se kam 1 rupaye ka hai.
- Kya `s` 0 ho sakta hai? **Haan.** Kuch din Kishan khaali box se shuru karta hai.
- Har step ki sabse badi value kya hai? Sales zyada se zyada 10^5 × 100 = 10^7 hai. Ant ka cash zyada se zyada 10^6 + 10^7 = 1.1 × 10^7 hai.

**Process.** 2 chhote steps. Pehle chai ka paisa: `c × p`. Phir box ka paisa: subah jo tha, plus chai ka paisa.

**Output.** Ek line me 2 numbers, beech me ek space. Pehle sales aati hai. Doosre number par ant ka cash aata hai.

> **Note:** Hamesha har step ki sabse badi value likho, sirf inputs ki nahi. Yahan sabse bada step 1.1 × 10^7 hai. Ek `int` lagbhag 2.1 × 10^9 tak rakhta hai, isliye `int` safe hai. Problem `metro-card-recharge` me yahi check alag jawab deta hai.

## Hal tak pahuncho

Chalo kuch din haath se nikaalte hain.

**Example 1:** `120 12 500` → `1440 1940`

Kyun ye example? Ye pehla sample hai. 12 rupaye ke 120 cup se 1440 rupaye bante hain. Box me subah 500 the, isliye ab 500 + 1440 = 1940 hain. Ye dikhata hai ki doosra number pehle number se banta hai.

**Example 2:** `0 15 250` → `0 250`

Kyun ye example? Ye doosra sample hai. Ek bhi cup nahi bika, isliye sales 0 hai. Hum phir bhi 2 numbers chhaapte hain. Ant ka cash sirf subah ka chhutta hai, 250. Jo program galti se `p` jodta hai, wo yahan 265 chhaapta hai.

**Example 3:** `250 4 0` → `1000 1000`

Kyun ye example? Box khaali se shuru hota hai. Tab dono numbers same hote hain. Ye achha check hai ki hum order nahi ulat rahe: agar 2 numbers barabar hain to swap dikhta hi nahi, isliye hume aise examples bhi chahiye jahan wo alag hon.

**Example 4:** `100000 100 1000000` → `10000000 11000000`

Kyun ye example? Har value apni sabse badi hai. Ye upar wali range table check karta hai. Jawab me 8 digits hain, aur wo phir bhi `int` me aata hai.

**Observations.**

- Jawab 2 numbers hai, 1 nahi. Story kehti hai "ek line me 2 numbers". Statement ki output line do baar padho.
- Doosra number pehle wale ko use karta hai. Isliye pehle sales nikalo, use ek variable me rakho, phir dobara use karo.
- Har value rupayon ka poora number hai. Koi division nahi, koi decimal nahi, isliye cast ki zaroorat nahi.

> **Note:** Beech ki value ko naam dena, jaise `sales`, code ko story jaisa padhne layak banata hai. Ye aapko `c * p` do baar type karne se bhi bachata hai, jo galti ki ek aur jagah hoti.

### Brute force

Kishan ko sikkon ke dher ke saath socho. Wo paisa ek ek cup karke gin sakta hai. Sales 0 se aur box `s` se shuru karo. Har cup ke liye dono me `p` jodo.

```text
READ c, p, s
sales ← 0
box ← s
REPEAT c times:
    sales ← sales + p
    box ← box + p
PRINT sales, " ", box
```

Ye sahi jawab deta hai, par `c` steps karta hai. Aapne is course me abhi loops nahi dekhe, aur yahan unki zaroorat bhi nahi. Hum is version ko sirf checker ki tarah use karte hain, tez wale ko test karne ke liye.

### Optimal

`p` ko baar baar, `c` baar jodna, bilkul wahi hai jo multiplication ka matlab hai. Isliye ek multiplication saari ginti kar deta hai.

```text
READ c, p, s
sales ← c × p
closing ← s + sales
PRINT sales, " ", closing
```

Ye 1 multiplication aur 1 addition karta hai, input kuch bhi ho.

**Ek galat mod.** Kuch learners `closing = s + p` likhte hain. Aankh dekhti hai "box ko daam milta hai", aur haath `p` type kar deta hai. Par `p` **1** cup ka daam hai. Box ko **saare** cups ka paisa milta hai, `c × p`. `120 12 500` ke liye ye `1440 512` chhaapta hai, jo bahut chhota hai.

**Ek aur galat mod.** Sirf sales chhapna, `1440`. Program mushkil hissa nikaal leta hai aur phir aadha output bhool jaata hai. Judge poori line compare karta hai, isliye ye Wrong Answer hai.

## Code likho

Submit se pehle ye check karo:

- Kya main **2** numbers chhaapta hoon, pehle sales?
- Kya unke beech bilkul ek space hai, aur koi `Rs` ya comma nahi?
- Kya doosra number `c × p` use karta hai, `p` nahi?
- Kya `0 15 250` `0 250` chhaapta hai?
- Kya maine check kiya ki sabse badi value, 1.1 × 10^7, mere type me aati hai?

[[code-tabs]]

C++ aur Java me values simple `int` hain. Python aur JavaScript me bhi simple numbers theek hain: JavaScript numbers lagbhag 9 × 10^15 tak exact hote hain.

## Jaancho aur seekho

Chalo code ko sample `120 12 500` par dry-run karte hain.

[[visual:chai-day-dry-run]]

| Step | c | p | s | sales | closing |
|---|---|---|---|---|---|
| read | 120 | 12 | 500 | – | – |
| sales | 120 | 12 | 500 | 1440 | – |
| closing | 120 | 12 | 500 | 1440 | 1940 |

Phir program `1440 1940` chhaapta hai. Dhyaan do ki `c`, `p` aur `s` kabhi nahi badalte. Hum nayi values ke liye sirf naye box jodte hain.

**Time complexity (samay) kya hai?** O(1). 1 multiplication, 1 addition aur 1 print, kisi bhi input ke liye. Brute force O(c) hai, kyunki wo har cup ke liye ek baar jodta hai.

**Space complexity kya hai?** O(1): 5 `int` boxes.

**Dilchasp observations.**

- Multiplication "same number ko kai baar jodo" ka chhota roop hai. Jab story kahe "har ek ka daam same hai", multiplication dhoondho.
- Jab ek jawab doosre jawab par tika ho, unhe order me nikalo aur pehle wale ko ek naam wale variable me rakho.
- Khaali box wala case, `s = 0`, dono numbers ko barabar bana deta hai. Aise tests swap nahi pakad sakte, isliye judge uske liye doosre tests use karta hai.

**Aam galtiyan.**

- Box me `c × p` ki jagah `p` jodna.
- Sirf sales chhapna.
- 2 numbers ko 2 lines me, ya galat order me chhapna.
- `Sales: 1440` jaise shabd chhapna, jo judge expect nahi karta.

> **Note:** Submit se pehle ek test sabse chhoti values ka aur ek sabse badi values ka banao. Yahan `0 1 0` aur `100000 100 1000000` ek minute se kam me dono sire cover kar dete hain.

**Related problems.** `marks-total-and-average` bhi ek total chhaapta hai, aur phir usi se bani ek doosri value. `rice-bags-and-loose` ek stock ko poore bags aur khule hisse me baantne ko kehta hai.

**Interview follow-up.** Maan lo Kishan biscuit bhi bechta hai: `b` packet, har ek `q` rupaye ka. Code kaise badlega? Sales ban jaati hai `c × p + b × q`, aur box ban jaata hai `s` plus wo. Phir range wala sawaal dobara poochho: bade counts aur daam ke saath, kya sum abhi bhi `int` me aata hai? Agar nahi, to C++ me `long long` ya Java me `long` use karo, jaise `metro-card-recharge` me.

**Story ka har maanga gaya jawab dhoondho, doosre ko pehle se banao, aur unhe bilkul sahi order aur shape me chhapo.**
