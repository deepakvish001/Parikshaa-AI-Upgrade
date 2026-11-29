## Samasya

**Sunrise Public School ke Mr. Tirkey ek student ke 3 weekly test marks type karte hain, har line me ek. SMS machine ko ye ek line me chahiye, usi order me, aur beech me bilkul ek space.**

```text
Input:
72
88
95
Output: 72 88 95
```

Numbers nahi badalte. Bas screen par unke baithne ka tareeka badalta hai: 3 line ban jaati hain 1 line.

## Samasya samjho

Is sawaal me process lagbhag nahi hai. Saara kaam output me hai. Isliye output format dheere padho, aur code likhne se pehle har space gino.

> **Note:** Judge aapka output expected output se character-by-character milaata hai. Space bhi ek character hai. `72 88 95`, `728895` aur `72  88 95` 3 alag outputs hain, aur sirf pehla sahi hai.

**Input.** 3 line, har line me ek poora number. Starter ne inhe pehle hi `hindi`, `science` aur `maths` me padh liya hai.

- Kya mark 0 ho sakta hai? **Haan.** Student 0 la sakta hai, aur use `0` hi chhapna hai.
- Kya mark 100 ho sakta hai? **Haan.** Isliye mark me 1, 2 ya 3 digits ho sakte hain.
- Kya mark me aage zero ho sakta hai, jaise `07`? **Nahi.** Hum har number waisa hi chhaapte hain.

**Output.** Ek line. Ise tukde-tukde dekho:

1. Hindi ka mark.
2. **Ek** space.
3. Science ka mark.
4. **Ek** space.
5. Maths ka mark, aur phir newline.

Gino: 3 values, 2 space, 1 newline. Pehle mark se pehle koi space nahi, aur aakhri ke baad bhi nahi.

**Process.** Kuch nahi. Jo values humare paas hain unhe beech me separator ke saath chhaapte hain.

Solution ki shakal ye hai:

```text
READ hindi, science, maths      (already done by the starter)
PRINT hindi, " ", science, " ", maths, newline
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain aur har ek ka exact output likhte hain.

**Udaharan 1:** `72`, `88`, `95` → `72 88 95`

Kyun ye example? Ye sample hai. Ye 3 line se 1 line me jaana dikhata hai, aur values ke beech ek space.

**Udaharan 2:** `100`, `9`, `64` → `100 9 64`

Kyun ye example? Marks me 3, 1 aur 2 digits hain. Separator numbers ki chaudai par nirbhar nahi karta. Wo hamesha ek space hai.

**Udaharan 3:** `0`, `0`, `0` → `0 0 0`

Kyun ye example? Ye sabse chhota case hai. Zero bhi ek value hai aur chhapni hai. Java me galat code `hindi + science + maths` yahan sirf `0` chhaapega.

**Udaharan 4:** `10`, `0`, `1` → `10 0 1`

Kyun ye example? Agar space bhool gaye to `1001` milta hai. Ye ek asli number jaisa dikhta hai, isliye screen par galti shayad nazar na aaye. Judge ko zaroor nazar aayegi.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Output ki lambai hai 3 marks ke digits plus bilkul 2 space.
- Output ka order input ka order hai. Hum kabhi sort ya swap nahi karte.
- Har input line ke baad wala newline chala gaya. Sirf aakhri newline bachta hai.

### Brute force

Sabse seedha tareeka hai 5 tukde ek-ek karke likhna: mark, space, mark, space, mark. Phir newline likho.

```text
WRITE hindi
WRITE " "
WRITE science
WRITE " "
WRITE maths
WRITE newline
```

Ye sahi hai, aur isse tukdon ki ginti saaf dikhti hai. Par isme 6 print calls hain, aur har ek jagah space chhoot sakta hai. Ye main idea saaf dikhata hai: **separator values ke beech jaate hain, unke baad nahi.**

### Optimal

5 tukdon ko ek print statement me jodo. C++ me unhe `<<` se `cout` me chain karo. Java me unhe `System.out.println` ke andar `+` se jodo, aur dhyaan rakho ki har 2 numbers ke beech ek text ka tukda ho.

```text
line ← hindi + " " + science + " " + maths
PRINT line
```

**Ek galat raasta.** Java me beginner likhta hai `System.out.println(hindi + science + maths)`. Sample ke liye ye `255` chhaapta hai. Java ko 3 numbers `+` se jude dikhte hain aur wo unhe jod deta hai. **Seekh: Java me 2 numbers ke beech `+` addition hai. Beech me `" "` rakho, tab `+` joining ban jaata hai.**

**Ek aur galat raasta.** C++ me `cout << hindi << science << maths` chhaapta hai `728895`. `<<` operator har value chhaapta hai, par aapke liye kabhi space nahi jodta. `" "` aapko khud bhejna hai.

**Teesra galat raasta.** Kuch learners input ki shakal copy karte hain aur har mark apni alag print line se chhaapte hain. Tab output me 3 line hoti hain, jo input hai, jawab nahi.

## Code likho

Code output ki ek line hai. Submit se pehle ye check karo:

- Kya line me bilkul 2 space hain, har jode ke beech ek?
- Kya aakhri mark ke baad koi space ya comma nahi hai?
- Java me, kya har 2 numbers ke beech text ka tukda `" "` hai?
- Kya maine ek hi print use kiya, taaki sab ek line me aaye?
- Kya maine order Hindi, Science, Maths rakha?

[[code-tabs]]

> **Note:** Yahan C++ aur Java alag dikhte hain, par tukde same hain: value, `" "`, value, `" "`, value. Tukde dekhna seekho, to har language aasaan ho jaati hai.

## Jaancho aur seekho

Chalo sample `72`, `88`, `95` par code ka dry run karte hain.

[[visual:marks-dry-run]]

| Kadam | hindi | science | maths | line |
|---|---|---|---|---|
| read | 72 | 88 | 95 | – |
| build | 72 | 88 | 95 | `72 88 95` |
| print | 72 | 88 | 95 | `72 88 95` |

**Time complexity (samay) kya hai?** O(1). Marks kuch bhi hon, hum hamesha 3 chhote numbers aur 2 space chhaapte hain.

**Space complexity kya hai?** O(1). Hum 3 numbers aur ek chhoti line rakhte hain.

**Dilchasp observations.**

- Wahi 3 numbers kai shakal me chhap sakte hain: har line me ek, spaces ke saath, commas ke saath. Shakal statement tay karta hai, aap nahi.
- Humara judge line ke bilkul end ka space maaf karta hai. Us par bharosa mat karo. Sakht judges maaf nahi karte, isliye separator sirf values ke beech chhapo.
- Tests me ek case hai jahan chipke digits asli number jaise dikhte hain, taaki galti chhup na sake.

**Aam galtiyan.**

- Koi space hi nahi (`728895`).
- Java ne marks jod diye, join nahi kiye (`255`).
- Har mark alag line me.
- Marks ke beech 2 space, ya space ki jagah comma.

**Related sawaal.** Agla `comma-separated-runs` try karo (values ke beech comma aur space), phir `line-per-value` (wahi shabd 2 shakal me).

**Interview follow-up.** Agar 3 nahi, 50 marks hon to? 49 separator haath se likhna practical nahi. Loops aap agle stage me seekhoge, aur tab bhi niyam wahi rahega: pehli value ko chhod kar har value se pehle separator chhapo.

> **Note:** Output format padhte waqt use zor se bolo: "mark, space, mark, space, mark, newline". Agar aapka code wahi baat nahi kehta, to run karne se pehle code theek karo.

**Values gino, separators gino, aur separator sirf values ke beech chhapo.**
