## Samasya

**Bhavna ke courier counter par 4 shelves ek line me hain. Har shaam har parcel ek shelf right khiskta hai, aur aakhri shelf ka parcel ghoom kar pehli shelf par aata hai. Sirf ek extra box, `temp`, se 4 values khiskao aur nayi line chhapo.**

```text
Input:  4 7 2 9
Output: 9 4 7 2
```

9 shelf 4 par tha. Uske right me jaane ki jagah nahi hai, isliye wo shelf 1 par aata hai. 4, 7 aur 2 har ek ek jagah right khiskte hain.

## Samasya samjho

Swap aap pehle se jaante ho: 2 boxes aur ek `temp`. Ye sawaal wahi baat 4 boxes ke liye poochta hai. Dheere padho aur input, process aur output dhoondho.

**Input.** Ek line me 4 poore numbers. Starter ne inhe pehle hi `shelf1`, `shelf2`, `shelf3` aur `shelf4` me padh liya hai.

- Number kitna bada ho sakta hai? Zyada se zyada 1000, isliye `int` kaafi se bhi zyada hai. Koi total ya product nahi banta, isliye kuch bhi 1000 se aage nahi badhta.
- Kya do shelves par same number ho sakta hai? **Haan.** `8 8 3 8` sahi input hai.
- Kya ginti hamesha same hai? **Haan.** Har baar bilkul 4 numbers.

**Output.** Ek line me 4 nayi values, single space se alag. Input `a b c d` ka jawab `d a b c` hai.

**Process.** Asli kaam yahi hai. Move ke baad:

1. `shelf1` me purana `shelf4` hona chahiye.
2. `shelf2` me purana `shelf1` hona chahiye.
3. `shelf3` me purana `shelf2` hona chahiye.
4. `shelf4` me purana `shelf3` hona chahiye.

Shabd **purana** hi poora sawaal hai. Box sirf apni latest value yaad rakhta hai. Jaise hi aap box me likhte ho, uski purani value chali jaati hai, aur jo line abhi bhi use chahti hai wo nayi value padh legi.

> **Note:** `shelf2 = shelf1` jaisa assignment copy karta hai. Ye move nahi karta. Iske chalne ke baad dono boxes me same number hota hai, aur `shelf2` ki purani value hamesha ke liye kho jaati hai, jab tak aapne use pehle bachaya na ho.

## Hal tak pahuncho

Order ke baare me sochne se pehle kuch inputs haath se karte hain.

**Udaharan 1:** `4 7 2 9` → `9 4 7 2`

Kyun ye example? Ye sample hai. Saari 4 values alag hain, isliye kisi bhi ek assignment ki galti output me dikh jaati hai.

**Udaharan 2:** `1 1 1 1000` → `1000 1 1 1`

Kyun ye example? Sirf aakhri shelf alag hai. Jo program aakhri value ko aage laana bhool jaaye wo `1 1 1 1` chhapta hai, aur galti turant dikhti hai.

**Udaharan 3:** `5 9 5 9` → `9 5 9 5`

Kyun ye example? Ye testing ka jaal hai. Yahan left move bhi wahi line deta hai, `9 5 9 5`. Jo program galat taraf khiskata hai wo ye test pass kar leta hai, isliye aisa ek test kuch saabit nahi karta. Aapko 4 alag values wale tests bhi chahiye.

**Udaharan 4:** `8 8 8 8` → `8 8 8 8`

Kyun ye example? Jab saari values barabar hon, to assignments ka har order sahi lagta hai. Toota hua program bhi pass ho jaata hai. Isse samajh aata hai ki judge alag values wale inputs bhi kyun use karta hai.

Dry run me hum Udaharan 1 follow karenge, kyunki isme har value alag hai.

**Observations.**

- Har nayi value apne left wale box se aati hai. Sirf pehli shelf apni value doosre sire se leti hai.
- 4 values khiskti hain, par sirf ek, purane `shelf4`, ke paas intezaar ki khaali jagah nahi hai. `temp` ko wahi value rakhni hai.
- Output hamesha input ka naya order hai. Koi number juda, khoya ya badla nahi jaata.

### Brute force

Sabse safe tareeka hai kisi purane box ko kabhi overwrite na karna. 4 naye boxes banao, har ek us purani shelf se copy kare jo use chahiye:

```text
new1 ← shelf4
new2 ← shelf1
new3 ← shelf2
new4 ← shelf3
PRINT new1, new2, new3, new4
```

In 4 lines ka order maayne nahi rakhta, kyunki purane boxes sirf padhe jaate hain, kabhi likhe nahi jaate. Ye sahi hai, aur apni soch jaanchne ka achha tareeka hai. Par ye 4 extra boxes leta hai, aur sawaal kehta hai ki shelves ko khud badlo, sirf ek box se.

### Optimal

Ab hum shelves me hi likhte hain, isliye lines ka **order** maayne rakhta hai.

**Ek galat mod.** Pehli koshish aam taur par parcels ko left se right follow karti hai:

```text
temp ← shelf4
shelf2 ← shelf1
shelf3 ← shelf2
shelf4 ← shelf3
shelf1 ← temp
```

Ise `4 7 2 9` par chalao. `shelf2 ← shelf1` ke baad `shelf2` 4 hai aur 7 chala gaya. Phir `shelf3 ← shelf2` wahi 4 copy karta hai, aur `shelf4 ← shelf3` bhi. Output `9 4 4 4` aata hai. Pehli value har box me copy ho gayi, jaise mohar lagti hai.

**Sudhaar.** Box me tabhi likho jab uski purani value use ho chuki ho. Purana `shelf4` hi aisi value hai jiske paas intezaar ki khaali jagah nahi, isliye use pehle bachate hain. Phir boxes ko **right se left** bharte hain:

```text
temp ← shelf4
shelf4 ← shelf3
shelf3 ← shelf2
shelf2 ← shelf1
shelf1 ← temp
PRINT shelf1, shelf2, shelf3, shelf4
```

Har line aisa box padhti hai jo abhi tak likha nahi gaya. Jab tak `shelf2` overwrite hota hai, uski purani value `shelf3` me safe pahunch chuki hoti hai. Ye 3-step swap wala hi idea hai: jo value khone wali hai use bachao, phir chain me copy karo.

> **Note:** Copies ki kisi bhi chain ka achha niyam: jis box me likh rahe ho wo pehle hi "use" ho chuka ho. Chain ke us sire se likhna shuru karo jo abhi bachaya gaya, aur usse door chalo.

**Ek aur galat mod.** `temp` hata do aur `shelf4 ← shelf3` se shuru karo. Purana 9 pehli hi line par kho jaata hai, aur aakhir me `shelf1 ← shelf4` uski jagah 2 copy karta hai. Aapko `2 4 7 2` milta hai.

## Code likho

Plan hai 5 assignments aur 1 print. Submit karne se pehle check karo:

- Kya maine kisi bhi aur assignment se **pehle** `shelf4` ko `temp` me bachaya?
- Kya copies right se left jaati hain: 4 me 3, phir 3 me 2, phir 2 me 1?
- Kya `shelf1 = temp` aakhri assignment hai?
- Kya maine parcels right khiskaye (`9 4 7 2`), left nahi (`7 2 9 4`)?
- Kya output ek line hai, single spaces ke saath, aur kuch nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `4 7 2 9` par dry-run karte hain.

[[visual:shelves-dry-run]]

| Step | shelf1 | shelf2 | shelf3 | shelf4 | temp |
|---|---|---|---|---|---|
| read | 4 | 7 | 2 | 9 | – |
| save | 4 | 7 | 2 | 9 | 9 |
| shelf4 ← shelf3 | 4 | 7 | 2 | 2 | 9 |
| shelf3 ← shelf2 | 4 | 7 | 7 | 2 | 9 |
| shelf2 ← shelf1 | 4 | 4 | 7 | 2 | 9 |
| shelf1 ← temp | 9 | 4 | 7 | 2 | 9 |

Beech ki rows dekho. Har pal bilkul ek value do baar dikhti hai, aur gayab value hamesha `temp` me ya apne right wale box me safe hai. Isi se pata chalta hai ki koi value khoyi nahi.

**Time complexity (samay) kya hai?** O(1). Program 5 assignments aur ek print karta hai, numbers kuch bhi hon.

**Space complexity kya hai?** O(1): ek extra box, `temp`. Brute force 4 extra boxes leta hai, phir bhi O(1), par optimal tareeka shelves ko unki jagah par hi badalta hai.

**Dilchasp observations.**

- Left khiskane ke liye ulta plan chahiye: `shelf1` bachao, left se right copy karo, aur `temp` ko `shelf4` me rakho.
- Ring me n boxes hon to bhi ek `temp` kaafi hai. Ye aap aage ke chapter me loop se likhoge.
- Barabar values wala test galat order chhupa sakta hai. Hamesha saari alag values se test karo.

**Aam galtiyan.**

- `shelf4` bachane ke baad left se right copy karna, jisse ek value har jagah fail jaati hai.
- Values ko left khiskana.
- `temp` bhool jaana, jisse aakhri value kho jaati hai.
- Numbers ke beech commas ya extra spaces chhapna.

> **Note:** Jab dry run galat jawab de, to lines randomly mat badlo. Upar jaisi table likho aur pehli row dhoondho jahan koi value gayab hoti hai. Wahi row bug hai.

**Related problems.** `swap-twice-check` 3-step swap dohraata hai aur jaanchta hai ki wo khud ko undo karta hai. `train-coach-reverse` temp boxes se values ko ulte order me rakhta hai.

**Interview follow-up.** 4 values ko **2** jagah right kaise khiskaoge, taaki `a b c d` ban jaaye `c d a b`? Hint: ye 2 alag swaps hain, `shelf1` ke saath `shelf3` aur `shelf2` ke saath `shelf4`.

**Jo value khone wali hai use bachao, phir usse door copy karo: yahi ek niyam assignments ki har chain ko safe banata hai.**
